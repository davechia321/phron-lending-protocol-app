import type BigNumber from 'bignumber.js';
import type { ContractTransaction } from 'ethers';

import type { LeToken20, VBnb } from 'libs/contracts';

export interface BorrowInput {
  leTokenContract: LeToken20 | VBnb;
  amountMantissa: BigNumber;
}

export type BorrowOutput = ContractTransaction;

const borrow = async ({ leTokenContract, amountMantissa }: BorrowInput): Promise<BorrowOutput> =>
  leTokenContract.borrow(amountMantissa.toFixed(),[]);

export default borrow;
