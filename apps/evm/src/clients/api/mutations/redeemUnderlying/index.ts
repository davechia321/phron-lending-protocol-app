import type BigNumber from 'bignumber.js';
import type { ContractTransaction } from 'ethers';

import type { LeToken20, VBnb } from 'libs/contracts';

export interface RedeemUnderlyingInput {
  leTokenContract: LeToken20 | VBnb;
  amountMantissa: BigNumber;
}

export type RedeemUnderlyingOutput = ContractTransaction;

const redeemUnderlying = async ({
  leTokenContract,
  amountMantissa,
}: RedeemUnderlyingInput): Promise<RedeemUnderlyingOutput> =>
  leTokenContract.redeemUnderlying(amountMantissa.toFixed(),[]);

export default redeemUnderlying;
