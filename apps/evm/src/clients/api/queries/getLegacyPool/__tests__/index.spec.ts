import type Vi from 'vitest';

import fakeLegacyPoolComptrollerContractResponses from '__mocks__/contracts/legacyPoolComptroller';
import fakePrimeContractResponses from '__mocks__/contracts/prime';
import fakeKredlyLensContractResponses from '__mocks__/contracts/kredlyLens';
import fakeAccountAddress, { altAddress } from '__mocks__/models/address';
import { markets } from '__mocks__/models/markets';
import tokens, { vai, krai } from '__mocks__/models/tokens';
import { BigNumber as BN } from 'ethers';

import type {
  LegacyPoolComptroller,
  Prime,
  ResilientOracle,
  VaiController,
  KredlyLens,
} from 'libs/contracts';

import getLegacyPool from '..';
import getLegacyPoolMarkets from '../../getLegacyPoolMarkets';
import {
  fakeBorrowCapsOutputs,
  fakeGetAssetsInOutput,
  fakeGetUnderlyingPriceOutputs,
  fakeGetVaiRepayAmountOutput,
  fakeGetXvsPriceOutput,
  fakeSupplyCapsOutputs,
  fakeLeTokenBalancesAllOutput,
  fakeXvsBorrowSpeedOutputs,
  fakeXvsSupplySpeedOutputs,
} from '../__testUtils__/fakeData';

vi.mock('clients/subgraph');
vi.mock('../../getLegacyPoolMarkets');

const fakeLegacyPoolComptrollerContract = {
  address: altAddress,
  getAllMarkets: async () => fakeLegacyPoolComptrollerContractResponses.getAllMarkets,
  getAssetsIn: async () => fakeGetAssetsInOutput,
  borrowCaps: async (leTokenAddress: keyof typeof fakeBorrowCapsOutputs) =>
    fakeBorrowCapsOutputs[leTokenAddress],
  supplyCaps: async (leTokenAddress: keyof typeof fakeSupplyCapsOutputs) =>
    fakeSupplyCapsOutputs[leTokenAddress],
  kredlyBorrowSpeeds: async (leTokenAddress: keyof typeof fakeXvsBorrowSpeedOutputs) =>
    fakeXvsBorrowSpeedOutputs[leTokenAddress],
  kredlySupplySpeeds: async (leTokenAddress: keyof typeof fakeXvsSupplySpeedOutputs) =>
    fakeXvsSupplySpeedOutputs[leTokenAddress],
} as unknown as LegacyPoolComptroller;

const fakeResilientOracleContract = {
  getPrice: async () => fakeGetXvsPriceOutput,
  getUnderlyingPrice: async (leTokenAddress: keyof typeof fakeGetUnderlyingPriceOutputs) =>
    fakeGetUnderlyingPriceOutputs[leTokenAddress],
} as unknown as ResilientOracle;

const fakeVaiControllerContract = {
  callStatic: {
    accrueVAIInterest: vi.fn(),
  },
  getVAIRepayAmount: async () => fakeGetVaiRepayAmountOutput,
} as unknown as VaiController;

const fakeKredlyLensContract = {
  callStatic: {
    leTokenMetadataAll: async () => fakeKredlyLensContractResponses.leTokenMetadataAll,
    leTokenBalancesAll: async () => fakeLeTokenBalancesAllOutput,
  },
} as unknown as KredlyLens;

describe('getLegacyPool', () => {
  beforeEach(() => {
    (getLegacyPoolMarkets as Vi.Mock).mockImplementation(() => ({ markets }));
  });

  it('returns core pool in the correct format', async () => {
    const response = await getLegacyPool({
      blocksPerDay: 28800,
      name: 'Fake pool name',
      description: 'Fake pool description',
      krai,
      vai,
      tokens,
      accountAddress: fakeAccountAddress,
      legacyPoolComptrollerContract: fakeLegacyPoolComptrollerContract,
      kredlyLensContract: fakeKredlyLensContract,
      vaiControllerContract: fakeVaiControllerContract,
      resilientOracleContract: fakeResilientOracleContract,
    });

    // Check VAI interests were accrued before being fetched
    expect(fakeVaiControllerContract.callStatic.accrueVAIInterest).toHaveBeenCalledTimes(1);
    expect(response).toMatchSnapshot();
  });

  it('fetches and formats Prime distributions and simulations if user is Prime', async () => {
    const fakePrimeContract = {
      tokens: async () => fakePrimeContractResponses.tokens,
      MINIMUM_STAKED_XVS: async () => fakePrimeContractResponses.MINIMUM_STAKED_XVS,
      getAllMarkets: async () => fakePrimeContractResponses.getAllMarkets,
      estimateAPR: async () => fakePrimeContractResponses.estimateAPR,
      calculateAPR: async () => fakePrimeContractResponses.calculateAPR,
    } as unknown as Prime;

    const response = await getLegacyPool({
      blocksPerDay: 28800,
      name: 'Fake pool name',
      description: 'Fake pool description',
      krai,
      vai,
      tokens,
      accountAddress: fakeAccountAddress,
      legacyPoolComptrollerContract: fakeLegacyPoolComptrollerContract,
      kredlyLensContract: fakeKredlyLensContract,
      vaiControllerContract: fakeVaiControllerContract,
      resilientOracleContract: fakeResilientOracleContract,
      primeContract: fakePrimeContract,
    });

    expect(response).toMatchSnapshot();
  });

  it('does not fetch Prime distributions if user is not Prime', async () => {
    const fakePrimeContract = {
      tokens: async () => ({
        ...fakePrimeContractResponses.tokens,
        exists: false,
      }),
      MINIMUM_STAKED_XVS: async () => fakePrimeContractResponses.MINIMUM_STAKED_XVS,
      getAllMarkets: async () => fakePrimeContractResponses.getAllMarkets,
      estimateAPR: async () => fakePrimeContractResponses.estimateAPR,
      calculateAPR: async () => fakePrimeContractResponses.calculateAPR,
    } as unknown as Prime;

    const response = await getLegacyPool({
      blocksPerDay: 28800,
      name: 'Fake pool name',
      description: 'Fake pool description',
      krai,
      vai,
      tokens,
      accountAddress: fakeAccountAddress,
      legacyPoolComptrollerContract: fakeLegacyPoolComptrollerContract,
      kredlyLensContract: fakeKredlyLensContract,
      vaiControllerContract: fakeVaiControllerContract,
      resilientOracleContract: fakeResilientOracleContract,
      primeContract: fakePrimeContract,
    });

    expect(response).toMatchSnapshot();
  });

  it('filters out Prime distributions and simulations that are 0', async () => {
    const fakePrimeContract = {
      tokens: async () => fakePrimeContractResponses.tokens,
      MINIMUM_STAKED_XVS: async () => fakePrimeContractResponses.MINIMUM_STAKED_XVS,
      getAllMarkets: async () => fakePrimeContractResponses.getAllMarkets,
      estimateAPR: async () => ({
        borrowAPR: BN.from(0),
        supplyAPR: BN.from(0),
      }),
      calculateAPR: async () => ({
        borrowAPR: BN.from(0),
        supplyAPR: BN.from(0),
      }),
    } as unknown as Prime;

    const response = await getLegacyPool({
      blocksPerDay: 28800,
      name: 'Fake pool name',
      description: 'Fake pool description',
      krai,
      vai,
      tokens,
      accountAddress: fakeAccountAddress,
      legacyPoolComptrollerContract: fakeLegacyPoolComptrollerContract,
      kredlyLensContract: fakeKredlyLensContract,
      vaiControllerContract: fakeVaiControllerContract,
      resilientOracleContract: fakeResilientOracleContract,
      primeContract: fakePrimeContract,
    });

    expect(response).toMatchSnapshot();
  });
});
