import BigNumber from 'bignumber.js';

import type { LegacyPoolComptroller } from 'libs/contracts';

export interface GetKredlyVaiVaultDailyRateInput {
  blocksPerDay: number;
  legacyPoolComptrollerContract: LegacyPoolComptroller;
}

export type GetKredlyVaiVaultDailyRateOutput = {
  dailyRateMantissa: BigNumber;
};

const getKredlyVaiVaultDailyRate = async ({
  blocksPerDay,
  legacyPoolComptrollerContract,
}: GetKredlyVaiVaultDailyRateInput): Promise<GetKredlyVaiVaultDailyRateOutput> => {
  const resp = await legacyPoolComptrollerContract.kredlyVAIVaultRate();

  return {
    dailyRateMantissa: new BigNumber(resp.toString()).times(blocksPerDay),
  };
};

export default getKredlyVaiVaultDailyRate;
