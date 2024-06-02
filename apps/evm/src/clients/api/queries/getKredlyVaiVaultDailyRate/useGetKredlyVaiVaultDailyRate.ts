import { type QueryObserverOptions, useQuery } from 'react-query';

import { type GetKredlyVaiVaultDailyRateOutput, getKredlyVaiVaultDailyRate } from 'clients/api';
import FunctionKey from 'constants/functionKey';
import { useGetChainMetadata } from 'hooks/useGetChainMetadata';
import { useGetLegacyPoolComptrollerContract } from 'libs/contracts';
import { useChainId } from 'libs/wallet';
import type { ChainId } from 'types';
import { callOrThrow } from 'utilities';

export type UseGetKredlyVaiVaultDailyRateQueryKey = [
  FunctionKey.GET_KREDLY_VAI_VAULT_DAILY_RATE,
  { chainId: ChainId },
];

type Options = QueryObserverOptions<
  GetKredlyVaiVaultDailyRateOutput,
  Error,
  GetKredlyVaiVaultDailyRateOutput,
  GetKredlyVaiVaultDailyRateOutput,
  UseGetKredlyVaiVaultDailyRateQueryKey
>;

const useGetKredlyVaiVaultDailyRate = (options?: Options) => {
  const { chainId } = useChainId();
  const { blocksPerDay } = useGetChainMetadata();
  const legacyPoolComptrollerContract = useGetLegacyPoolComptrollerContract();

  return useQuery(
    [FunctionKey.GET_KREDLY_VAI_VAULT_DAILY_RATE, { chainId }],
    () =>
      callOrThrow({ legacyPoolComptrollerContract }, params =>
        getKredlyVaiVaultDailyRate({
          ...params,
          blocksPerDay,
        }),
      ),
    {
      ...options,
      enabled:
        !!legacyPoolComptrollerContract && (options?.enabled === undefined || options?.enabled),
    },
  );
};

export default useGetKredlyVaiVaultDailyRate;
