import BigNumber from 'bignumber.js';

import type { IsolatedPoolComptroller, LegacyPoolComptroller } from 'libs/contracts';

export interface GetHypotheticalAccountLiquidityInput {
  comptrollerContract: LegacyPoolComptroller | IsolatedPoolComptroller;
  accountAddress: string;
  leTokenAddress: string;
  leTokenBalanceOfMantissa: BigNumber;
  leTokenBorrowAmountMantissa?: BigNumber;
}

export type GetHypotheticalAccountLiquidityOutput = [BigNumber, BigNumber, BigNumber];

const getHypotheticalAccountLiquidity = async ({
  comptrollerContract,
  accountAddress,
  leTokenAddress,
  leTokenBalanceOfMantissa,
  leTokenBorrowAmountMantissa = new BigNumber(0),
}: GetHypotheticalAccountLiquidityInput): Promise<GetHypotheticalAccountLiquidityOutput> => {
  const res = await comptrollerContract.getHypotheticalAccountLiquidity(
    accountAddress.toLowerCase(),
    leTokenAddress,
    leTokenBalanceOfMantissa.toFixed(),
    leTokenBorrowAmountMantissa.toFixed(),
  );

  return [
    new BigNumber(res[0].toString()),
    new BigNumber(res[1].toString()),
    new BigNumber(res[2].toString()),
  ];
};
export default getHypotheticalAccountLiquidity;
