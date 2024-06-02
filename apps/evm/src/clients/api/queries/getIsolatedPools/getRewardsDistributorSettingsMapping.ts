import {
  type IsolatedPoolComptroller,
  type PoolLens,
  type RewardsDistributor,
  getRewardsDistributorContract,
} from 'libs/contracts';
import type { Provider } from 'libs/wallet';
import extractSettledPromiseValue from 'utilities/extractSettledPromiseValue';

export interface RewardsDistributorSettingsPromise {
  leTokenAddress: string;
  rewardsDistributorAddress: string;
  promises: [
    ReturnType<RewardsDistributor['rewardToken']>,
    ReturnType<RewardsDistributor['rewardTokenSupplySpeeds']>,
    ReturnType<RewardsDistributor['rewardTokenBorrowSpeeds']>,
    ReturnType<RewardsDistributor['rewardTokenSupplyState']>,
    ReturnType<RewardsDistributor['rewardTokenBorrowState']>,
  ];
}

export interface RewardsDistributorSettingsResult {
  rewardsDistributorAddress: string;
  rewardTokenAddress: string;
  rewardTokenSupplySpeeds: Awaited<ReturnType<RewardsDistributor['rewardTokenSupplySpeeds']>>;
  rewardTokenBorrowSpeeds: Awaited<ReturnType<RewardsDistributor['rewardTokenBorrowSpeeds']>>;
  rewardTokenSupplyState: Awaited<ReturnType<RewardsDistributor['rewardTokenSupplyState']>>;
  rewardTokenBorrowState: Awaited<ReturnType<RewardsDistributor['rewardTokenBorrowState']>>;
}

export interface GetRewardsDistributorSettingsMappingInput {
  provider: Provider;
  getRewardDistributorsResults: PromiseSettledResult<
    Awaited<ReturnType<IsolatedPoolComptroller['getRewardDistributors']>>
  >[];
  poolResults: Awaited<ReturnType<PoolLens['getAllPools']>>;
}

export interface GetRewardsDistributorSettingsMappingOutput {
  [leTokenAddress: string]: RewardsDistributorSettingsResult[];
}

const getRewardsDistributorSettingsMapping = async ({
  getRewardDistributorsResults,
  poolResults,
  provider,
}: GetRewardsDistributorSettingsMappingInput) => {
  const rewardsDistributorSettingsPromises: RewardsDistributorSettingsPromise[] = [];

  poolResults.forEach((poolResult, index) => {
    const poolRewardsDistributorAddresses = extractSettledPromiseValue(
      getRewardDistributorsResults[index],
    );

    if (!poolRewardsDistributorAddresses) {
      return;
    }

    const poolLeTokenAddresses = poolResult.leTokens.map(({ leToken }) => leToken);

    poolRewardsDistributorAddresses.forEach(rewardsDistributorAddress =>
      poolLeTokenAddresses.forEach(leTokenAddress => {
        const rewardDistributorContract = getRewardsDistributorContract({
          address: rewardsDistributorAddress,
          signerOrProvider: provider,
        });

        rewardsDistributorSettingsPromises.push({
          leTokenAddress,
          rewardsDistributorAddress,
          promises: [
            rewardDistributorContract.rewardToken(),
            rewardDistributorContract.rewardTokenSupplySpeeds(leTokenAddress),
            rewardDistributorContract.rewardTokenBorrowSpeeds(leTokenAddress),
            rewardDistributorContract.rewardTokenSupplyState(leTokenAddress),
            rewardDistributorContract.rewardTokenBorrowState(leTokenAddress),
          ],
        });
      }),
    );
  });

  const rewardsDistributorSettingsResults = await Promise.allSettled(
    rewardsDistributorSettingsPromises.map(rewardsDistributorSettingsPromise =>
      Promise.all(rewardsDistributorSettingsPromise.promises),
    ),
  );

  return rewardsDistributorSettingsResults.reduce<GetRewardsDistributorSettingsMappingOutput>(
    (acc, rewardsDistributorSettingsResult, index) => {
      const result = extractSettledPromiseValue(rewardsDistributorSettingsResult);
      const rewardsDistributorSettingsPromise = rewardsDistributorSettingsPromises[index];

      if (!result) {
        return acc;
      }

      const { leTokenAddress: unformattedLeTokenAddress, rewardsDistributorAddress } =
        rewardsDistributorSettingsPromise;
      const leTokenAddress = unformattedLeTokenAddress.toLowerCase();

      if (!acc[leTokenAddress]) {
        acc[leTokenAddress] = [];
      }

      const settings: RewardsDistributorSettingsResult = {
        rewardsDistributorAddress,
        rewardTokenAddress: result[0],
        rewardTokenSupplySpeeds: result[1],
        rewardTokenBorrowSpeeds: result[2],
        rewardTokenSupplyState: result[3],
        rewardTokenBorrowState: result[4],
      };

      return {
        ...acc,
        [leTokenAddress]: (acc[leTokenAddress] || []).concat([settings]),
      };
    },
    {},
  );
};

export default getRewardsDistributorSettingsMapping;
