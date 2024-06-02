import BigNumber from 'bignumber.js';

import type { PrimeApy } from 'types';
import {
  appendPrimeSimulationDistributions,
  convertAprToApy,
  extractSettledPromiseValue,
} from 'utilities';

import getLegacyPoolMarkets from '../getLegacyPoolMarkets';
import { formatToPool } from './formatToPool';
import type { GetLegacyPoolInput, GetLegacyPoolOutput } from './types';

export type { GetLegacyPoolInput, GetLegacyPoolOutput } from './types';

const getLegacyPool = async ({
  blocksPerDay,
  name,
  description,
  krai,
  vai,
  tokens,
  accountAddress,
  legacyPoolComptrollerContract,
  kredlyLensContract,
  vaiControllerContract,
  resilientOracleContract,
  primeContract,
}: GetLegacyPoolInput): Promise<GetLegacyPoolOutput> => {
  const [
    marketsResult,
    mainMarkets,
    xvsPriceMantissaResult,
    primeLeTokenAddressesResult,
    primeMinimumXvsToStakeResult,
    userPrimeTokenResult,
    assetsInResult,
    _accrueVaiInterestResult,
    vaiRepayAmountResult,
  ] = await Promise.allSettled([
    // Fetch all markets
    legacyPoolComptrollerContract.getAllMarkets(),
    // Fetch main markets to get the supplier and borrower counts
    // TODO: fetch borrower and supplier counts from subgraph once available
    getLegacyPoolMarkets({ krai }),
    // Fetch KRAI price
    resilientOracleContract.getPrice(krai.address),
    // Prime related calls
    primeContract?.getAllMarkets(),
    primeContract?.MINIMUM_STAKED_XVS(),
    // Account related calls
    accountAddress ? primeContract?.tokens(accountAddress) : undefined,
    accountAddress ? legacyPoolComptrollerContract.getAssetsIn(accountAddress) : undefined,
    // Call (statically) accrueVAIInterest to calculate past accrued interests before fetching all
    // interests. Since multicall will batch these requests, the call to accrueVAIInterest and
    // getVAIRepayAmount will happen in the same request (thus making the accrual possible)
    accountAddress ? vaiControllerContract.callStatic.accrueVAIInterest() : undefined,
    accountAddress ? vaiControllerContract.getVAIRepayAmount(accountAddress) : undefined,
  ]);

  if (marketsResult.status === 'rejected') {
    throw new Error(marketsResult.reason);
  }

  if (xvsPriceMantissaResult.status === 'rejected') {
    throw new Error(xvsPriceMantissaResult.reason);
  }

  const leTokenAddresses = marketsResult.value;
  const primeLeTokenAddresses = extractSettledPromiseValue(primeLeTokenAddressesResult) || [];
  const primeMinimumXvsToStakeMantissa = extractSettledPromiseValue(primeMinimumXvsToStakeResult);
  const isUserPrime = extractSettledPromiseValue(userPrimeTokenResult)?.exists || false;

  // Fetch underlying token prices
  const underlyingTokenPricePromises = Promise.allSettled(
    leTokenAddresses.map(leTokenAddress => resilientOracleContract.getUnderlyingPrice(leTokenAddress)),
  );

  // Fetch leToken borrow and supply caps
  const borrowCapsPromises = Promise.allSettled(
    leTokenAddresses.map(leTokenAddress => legacyPoolComptrollerContract.borrowCaps(leTokenAddress)),
  );
  const supplyCapsPromises = Promise.allSettled(
    leTokenAddresses.map(leTokenAddress => legacyPoolComptrollerContract.supplyCaps(leTokenAddress)),
  );

  // Fetch leToken borrow and supply speeds
  const xvsBorrowSpeedPromises = Promise.allSettled(
    leTokenAddresses.map(leTokenAddress =>
      legacyPoolComptrollerContract.kredlyBorrowSpeeds(leTokenAddress),
    ),
  );
  const xvsSupplySpeedPromises = Promise.allSettled(
    leTokenAddresses.map(leTokenAddress =>
      legacyPoolComptrollerContract.kredlySupplySpeeds(leTokenAddress),
    ),
  );

  // Fetch leToken meta data and user balance
  const leTokenMetaDataPromises = Promise.allSettled([
    // Fetch leToken data
    kredlyLensContract.callStatic.leTokenMetadataAll(leTokenAddresses),
    // Fetch user leToken balances
    accountAddress
      ? kredlyLensContract.callStatic.leTokenBalancesAll(leTokenAddresses, accountAddress)
      : undefined,
  ]);

  // Fetch Prime distributions
  const primeAprPromises =
    primeContract && isUserPrime
      ? Promise.allSettled(
          accountAddress
            ? primeLeTokenAddresses.map(primeLeTokenAddress =>
                primeContract.calculateAPR(primeLeTokenAddress, accountAddress),
              )
            : [],
        )
      : undefined;

  const underlyingTokenPriceResults = await underlyingTokenPricePromises;
  const borrowCapsResults = await borrowCapsPromises;
  const supplyCapsResults = await supplyCapsPromises;
  const xvsBorrowSpeedResults = await xvsBorrowSpeedPromises;
  const xvsSupplySpeedResults = await xvsSupplySpeedPromises;
  const [leTokenMetaDataResults, userLeTokenBalancesResults] = await leTokenMetaDataPromises;
  const primeAprResults = (await primeAprPromises) || [];

  if (leTokenMetaDataResults.status === 'rejected') {
    throw new Error(leTokenMetaDataResults.reason);
  }

  const primeApyMap = new Map<string, PrimeApy>();
  primeAprResults.forEach((primeAprResult, index) => {
    if (primeAprResult.status !== 'fulfilled') {
      return;
    }

    const primeApr = primeAprResult.value;

    const apys: PrimeApy = {
      borrowApy: convertAprToApy({ aprBips: primeApr?.borrowAPR.toString() || '0' }),
      supplyApy: convertAprToApy({ aprBips: primeApr?.supplyAPR.toString() || '0' }),
    };

    primeApyMap.set(primeLeTokenAddresses[index], apys);
  });

  const vaiRepayAmountMantissa = extractSettledPromiseValue(vaiRepayAmountResult);

  const pool = formatToPool({
    blocksPerDay,
    name,
    krai,
    vai,
    tokens,
    description,
    comptrollerContractAddress: legacyPoolComptrollerContract.address,
    leTokenMetaDataResults: leTokenMetaDataResults.value,
    underlyingTokenPriceResults,
    borrowCapsResults,
    supplyCapsResults,
    xvsBorrowSpeedResults,
    xvsSupplySpeedResults,
    xvsPriceMantissa: new BigNumber(xvsPriceMantissaResult.value.toString()),
    userCollateralizedLeTokenAddresses: extractSettledPromiseValue(assetsInResult),
    userLeTokenBalances: extractSettledPromiseValue(userLeTokenBalancesResults),
    userVaiBorrowBalanceMantissa: vaiRepayAmountMantissa
      ? new BigNumber(vaiRepayAmountMantissa.toString())
      : undefined,
    primeApyMap,
    mainMarkets: extractSettledPromiseValue(mainMarkets)?.markets,
  });

  // Fetch Prime simulations and add them to distributions
  if (primeContract && primeMinimumXvsToStakeMantissa) {
    await appendPrimeSimulationDistributions({
      assets: pool.assets,
      primeContract,
      primeLeTokenAddresses,
      accountAddress,
      primeMinimumXvsToStakeMantissa: new BigNumber(primeMinimumXvsToStakeMantissa.toString()),
      krai,
    });
  }

  return {
    pool,
  };
};

export default getLegacyPool;
