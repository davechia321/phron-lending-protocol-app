import BigNumber from 'bignumber.js';

import compTrollerResponses from '__mocks__/contracts/legacyPoolComptroller';

import type { LegacyPoolComptroller } from 'libs/contracts';

import getHypotheticalAccountLiquidity from '.';

describe('api/queries/getHypotheticalAccountLiquidity', () => {
  test('with account return asset with updated hypothetical Account Liquidity', async () => {
    const fakeContract = {
      getHypotheticalAccountLiquidity: async () =>
        compTrollerResponses.getHypotheticalAccountLiquidity,
    } as unknown as LegacyPoolComptroller;

    const response = await getHypotheticalAccountLiquidity({
      comptrollerContract: fakeContract,
      accountAddress: '0x34111',
      leTokenAddress: '0xq3k9',
      leTokenBalanceOfMantissa: new BigNumber(0),
      leTokenBorrowAmountMantissa: new BigNumber(0),
    });
    expect(response).toMatchSnapshot();
  });
});
