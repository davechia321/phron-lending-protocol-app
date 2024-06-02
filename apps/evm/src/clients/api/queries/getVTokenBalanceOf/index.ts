import BigNumber from 'bignumber.js';

import type { LeToken20, VBnb } from 'libs/contracts';

export interface GetLeTokenBalanceOfInput {
  leTokenContract: LeToken20 | VBnb;
  accountAddress: string;
}

export type GetLeTokenBalanceOfOutput = {
  balanceMantissa: BigNumber;
};

const getVTokenBalanceOf = async ({
  leTokenContract,
  accountAddress,
}: GetLeTokenBalanceOfInput): Promise<GetLeTokenBalanceOfOutput> => {
  const res = await leTokenContract.balanceOf(accountAddress);

  return {
    balanceMantissa: new BigNumber(res.toString()),
  };
};

export default getVTokenBalanceOf;
