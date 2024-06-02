import type BigNumber from 'bignumber.js';

import type { KredlyLens } from 'libs/contracts';
import type { Token } from 'types';

import type { LegacyPoolPendingRewardGroup } from '../types';
import formatRewardSummaryData from './formatRewardSummaryData';

function formatToLegacyPoolPendingRewardGroup({
  comptrollerContractAddress,
  kredlyLensPendingRewards,
  tokenPriceMapping,
  tokens,
}: {
  comptrollerContractAddress: string;
  tokenPriceMapping: Record<string, BigNumber>;
  tokens: Token[];
  kredlyLensPendingRewards: Awaited<ReturnType<KredlyLens['pendingRewards']>>;
}) {
  const rewardSummaryData = formatRewardSummaryData({
    rewardSummary: kredlyLensPendingRewards,
    tokenPriceMapping,
    tokens,
  });

  if (!rewardSummaryData) {
    return;
  }

  const { rewardToken, rewardAmountMantissa, rewardAmountCents, leTokenAddressesWithPendingReward } =
    rewardSummaryData;

  const pendingRewardGroup: LegacyPoolPendingRewardGroup = {
    type: 'legacyPool',
    comptrollerAddress: comptrollerContractAddress,
    rewardToken,
    rewardAmountCents,
    rewardAmountMantissa,
    leTokenAddressesWithPendingReward,
  };

  return pendingRewardGroup;
}

export default formatToLegacyPoolPendingRewardGroup;
