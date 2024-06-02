import type BigNumber from 'bignumber.js';

import type { AssetDistribution, Token, LeToken } from 'types';
import { formatRewardDistribution, multiplyMantissaDaily } from 'utilities';

export interface FormatDistributionsInput {
  blocksPerDay: number;
  xvsSpeedMantissa: BigNumber;
  balanceDollars: BigNumber;
  xvsPriceDollars: BigNumber;
  krai: Token;
  leToken: LeToken;
  primeApy?: BigNumber;
}

export const formatDistributions = ({
  blocksPerDay,
  xvsSpeedMantissa,
  balanceDollars,
  xvsPriceDollars,
  krai,
  leToken,
  primeApy,
}: FormatDistributionsInput) => {
  const dailyDistributedXvs = multiplyMantissaDaily({
    mantissa: xvsSpeedMantissa,
    decimals: krai.decimals,
    blocksPerDay,
  });

  const xvsDistribution = formatRewardDistribution({
    rewardToken: krai,
    rewardTokenPriceDollars: xvsPriceDollars,
    dailyDistributedRewardTokens: dailyDistributedXvs,
    balanceDollars,
  });

  const distributions: AssetDistribution[] = [xvsDistribution];

  if (primeApy && !primeApy.isEqualTo(0)) {
    const primeDistribution: AssetDistribution = {
      type: 'prime',
      apyPercentage: primeApy,
      token: leToken.underlyingToken,
    };

    distributions.push(primeDistribution);
  }

  return distributions;
};
