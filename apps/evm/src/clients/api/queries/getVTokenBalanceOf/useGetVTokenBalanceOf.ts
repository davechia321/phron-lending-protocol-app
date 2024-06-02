import { type QueryObserverOptions, useQuery } from 'react-query';

import getVTokenBalanceOf, {
  type GetLeTokenBalanceOfInput,
  type GetLeTokenBalanceOfOutput,
} from 'clients/api/queries/getVTokenBalanceOf';
import FunctionKey from 'constants/functionKey';
import { useGetVTokenContract } from 'libs/contracts';
import { useChainId } from 'libs/wallet';
import type { ChainId, LeToken } from 'types';
import { callOrThrow } from 'utilities';

interface TrimmedGetLeTokenBalanceOfInput extends Omit<GetLeTokenBalanceOfInput, 'leTokenContract'> {
  leToken: LeToken;
}

export type UseGetLeTokenBalanceOfQueryKey = [
  FunctionKey.GET_V_TOKEN_BALANCE,
  Omit<TrimmedGetLeTokenBalanceOfInput, 'leToken'> & {
    leTokenAddress: string;
    chainId: ChainId;
  },
];

type Options = QueryObserverOptions<
  GetLeTokenBalanceOfOutput,
  Error,
  GetLeTokenBalanceOfOutput,
  GetLeTokenBalanceOfOutput,
  UseGetLeTokenBalanceOfQueryKey
>;

const useGetVTokenBalanceOf = (
  { accountAddress, leToken }: TrimmedGetLeTokenBalanceOfInput,
  options?: Options,
) => {
  const { chainId } = useChainId();
  const leTokenContract = useGetVTokenContract({ leToken });

  return useQuery(
    [FunctionKey.GET_V_TOKEN_BALANCE, { accountAddress, leTokenAddress: leToken.address, chainId }],
    () =>
      callOrThrow({ leTokenContract }, params =>
        getVTokenBalanceOf({
          ...params,
          accountAddress,
        }),
      ),
    options,
  );
};

export default useGetVTokenBalanceOf;
