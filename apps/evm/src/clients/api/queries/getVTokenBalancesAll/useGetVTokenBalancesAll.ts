import { type QueryObserverOptions, useQuery } from 'react-query';

import getVTokenBalancesAll, {
  type GetLeTokenBalancesAllInput,
  type GetLeTokenBalancesAllOutput,
} from 'clients/api/queries/getVTokenBalancesAll';
import FunctionKey from 'constants/functionKey';
import { useGetPoolLensContract } from 'libs/contracts';
import { useChainId } from 'libs/wallet';
import type { ChainId } from 'types';
import { callOrThrow } from 'utilities';

type TrimmedGetLeTokenBalancesAllInput = Omit<GetLeTokenBalancesAllInput, 'poolLensContract'>;

export type UseGetLeTokenBalancesAllQueryKey = [
  FunctionKey.GET_V_TOKEN_BALANCES_ALL,
  TrimmedGetLeTokenBalancesAllInput & {
    chainId: ChainId;
  },
];

type Options = QueryObserverOptions<
  GetLeTokenBalancesAllOutput,
  Error,
  GetLeTokenBalancesAllOutput,
  GetLeTokenBalancesAllOutput,
  UseGetLeTokenBalancesAllQueryKey
>;

const useGetVTokenBalancesAll = (input: TrimmedGetLeTokenBalancesAllInput, options?: Options) => {
  const { chainId } = useChainId();
  const poolLensContract = useGetPoolLensContract();

  return useQuery(
    [FunctionKey.GET_V_TOKEN_BALANCES_ALL, { ...input, chainId }],
    () =>
      callOrThrow({ poolLensContract }, params => getVTokenBalancesAll({ ...params, ...input })),
    options,
  );
};

export default useGetVTokenBalancesAll;
