import BigNumber from 'bignumber.js';
import { BigNumber as BN } from 'ethers';

import { CHAIN_METADATA } from 'constants/chainMetadata';
import type { LegacyPoolComptroller } from 'libs/contracts';
import { ChainId } from 'types';

import getKredlyVaiVaultDailyRate from '.';

describe('api/queries/getKredlyVaiVaultDailyRate', () => {
  test('returns the vault rate state on success', async () => {
    const fakeOutput = BN.from('1000');

    const kredlyVaiVaultRateMock = vi.fn(async () => fakeOutput);

    const fakeContract = {
      kredlyVAIVaultRate: kredlyVaiVaultRateMock,
    } as unknown as LegacyPoolComptroller;

    const response = await getKredlyVaiVaultDailyRate({
      legacyPoolComptrollerContract: fakeContract,
      blocksPerDay: 28800,
    });

    expect(kredlyVaiVaultRateMock).toHaveBeenCalledTimes(1);
    expect(response).toEqual({
      dailyRateMantissa: new BigNumber(fakeOutput.toString()).times(
        CHAIN_METADATA[ChainId.BSC_TESTNET].blocksPerDay,
      ),
    });
  });
});
