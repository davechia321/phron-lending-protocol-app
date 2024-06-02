import { type QueryObserverOptions, useQuery } from 'react-query';

import getVTokenInterestRateModel, {
  type GetLeTokenInterestRateModelOutput,
} from 'clients/api/queries/getVTokenInterestRateModel';
import FunctionKey from 'constants/functionKey';
import { useGetVTokenContract } from 'libs/contracts';
import { useChainId } from 'libs/wallet';
import type { ChainId, LeToken } from 'types';
import { callOrThrow } from 'utilities';

export type UseGetLeTokenInterestRateModelQueryKey = [
  FunctionKey.GET_V_TOKEN_INTEREST_RATE_MODEL,
  { leTokenAddress: string; chainId: ChainId },
];

type Options = QueryObserverOptions<
  GetLeTokenInterestRateModelOutput,
  Error,
  GetLeTokenInterestRateModelOutput,
  GetLeTokenInterestRateModelOutput,
  UseGetLeTokenInterestRateModelQueryKey
>;

const useGetVTokenInterestRateModel = ({ leToken }: { leToken: LeToken }, options?: Options) => {
  const { chainId } = useChainId();
  const leTokenContract = useGetVTokenContract({ leToken });

  return useQuery(
    [FunctionKey.GET_V_TOKEN_INTEREST_RATE_MODEL, { leTokenAddress: leToken.address, chainId }],
    () => callOrThrow({ leTokenContract }, getVTokenInterestRateModel),
    options,
  );
};

export default useGetVTokenInterestRateModel;
