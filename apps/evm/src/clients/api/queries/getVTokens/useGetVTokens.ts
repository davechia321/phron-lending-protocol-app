import { type QueryObserverOptions, useQuery } from 'react-query';

import getVTokens, { type GetLeTokensOutput } from 'clients/api/queries/getVTokens';
import FunctionKey from 'constants/functionKey';
import {
  useGetLegacyPoolComptrollerContract,
  useGetPoolLensContract,
  useGetPoolRegistryContractAddress,
  useGetKredlyLensContract,
} from 'libs/contracts';
import { useGetTokens } from 'libs/tokens';
import { useChainId } from 'libs/wallet';
import type { ChainId } from 'types';
import { callOrThrow } from 'utilities';

export type UseGetLeTokensQueryKey = [
  FunctionKey.GET_LETOKENS,
  {
    chainId: ChainId;
  },
];

type Options = QueryObserverOptions<
  GetLeTokensOutput,
  Error,
  GetLeTokensOutput,
  GetLeTokensOutput,
  UseGetLeTokensQueryKey
>;

const useGetVTokens = (options?: Options) => {
  const { chainId } = useChainId();
  const tokens = useGetTokens();

  const kredlyLensContract = useGetKredlyLensContract();
  const legacyPoolComptrollerContract = useGetLegacyPoolComptrollerContract();
  const poolLensContract = useGetPoolLensContract();
  const poolRegistryContractAddress = useGetPoolRegistryContractAddress();

  return useQuery(
    [
      FunctionKey.GET_LETOKENS,
      {
        chainId,
      },
    ],
    () =>
      callOrThrow({ poolLensContract, poolRegistryContractAddress }, params =>
        getVTokens({
          legacyPoolComptrollerContract,
          kredlyLensContract,
          tokens,
          ...params,
        }),
      ),
    options,
  );
};

export default useGetVTokens;
