import fakeLegacyPoolComptrollerContractResponses from '__mocks__/contracts/legacyPoolComptroller';
import fakePoolLensContractResponses from '__mocks__/contracts/poolLens';
import fakeKredlyLensContractResponses from '__mocks__/contracts/kredlyLens';
import fakePoolRegistryContractAddress from '__mocks__/models/address';
import tokens from '__mocks__/models/tokens';

import type { LegacyPoolComptroller, PoolLens, KredlyLens } from 'libs/contracts';

import getVTokens from '..';

const fakePoolLensContract = {
  getAllPools: async () => fakePoolLensContractResponses.getAllPools,
} as unknown as PoolLens;

const fakeKredlyLensContract = {
  callStatic: {
    leTokenMetadataAll: async () => fakeKredlyLensContractResponses.leTokenMetadataAll,
  },
} as unknown as KredlyLens;

const fakeLegacyPoolComptrollerContract = {
  getAllMarkets: async () => fakeLegacyPoolComptrollerContractResponses.getAllMarkets,
} as unknown as LegacyPoolComptroller;

describe('api/queries/getVTokens', () => {
  it('returns the leTokens on success', async () => {
    const response = await getVTokens({
      tokens,
      kredlyLensContract: fakeKredlyLensContract,
      legacyPoolComptrollerContract: fakeLegacyPoolComptrollerContract,
      poolLensContract: fakePoolLensContract,
      poolRegistryContractAddress: fakePoolRegistryContractAddress,
    });

    expect(response).matchSnapshot();
  });

  it('still functions without passing kredlyLensContract or legacyPoolComptrollerContract', async () => {
    const response = await getVTokens({
      tokens,
      poolLensContract: fakePoolLensContract,
      poolRegistryContractAddress: fakePoolRegistryContractAddress,
    });

    expect(response).matchSnapshot();
  });
});
