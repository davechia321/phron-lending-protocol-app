import BigNumber from 'bignumber.js';

import type { Prime } from 'libs/contracts';

export interface GetPrimeDistributionForMarketInput {
  leTokenAddress: string;
  primeContract: Prime;
}

export interface GetPrimeDistributionForMarketOutput {
  totalDistributedMantissa: BigNumber;
}

const getPrimeDistributionForMarket = async ({
  leTokenAddress,
  primeContract,
}: GetPrimeDistributionForMarketInput): Promise<GetPrimeDistributionForMarketOutput> => {
  const totalDistributedMantissa = await primeContract.incomeDistributionYearly(leTokenAddress);

  return {
    totalDistributedMantissa: new BigNumber(totalDistributedMantissa.toString()),
  };
};

export default getPrimeDistributionForMarket;
