import BigNumber from 'bignumber.js';
import { useMemo } from 'react';

import { useGetLegacyPoolMarkets } from 'clients/api';
import { useGetToken } from 'libs/tokens';
import { convertTokensToMantissa } from 'utilities';

export interface UseGetLegacyPoolTotalXvsDistributedOutput {
  isLoading: boolean;
  data?: {
    totalXvsDistributedMantissa: BigNumber;
  };
}

// TODO: get from subgraph

const useGetLegacyPoolTotalXvsDistributed = (): UseGetLegacyPoolTotalXvsDistributedOutput => {
  const { data: getLegacyPoolMarketsData, isLoading: isGetMainAssetsLoading } =
    useGetLegacyPoolMarkets();

  const krai = useGetToken({
    symbol: 'KRAI',
  });

  const totalXvsDistributedMantissa = useMemo(() => {
    const totalXvsDistributedTokens = getLegacyPoolMarketsData?.markets?.reduce(
      (acc, market) => acc.plus(market.totalXvsDistributedTokens),
      new BigNumber(0),
    );

    return (
      totalXvsDistributedTokens &&
      krai &&
      convertTokensToMantissa({
        value: totalXvsDistributedTokens,
        token: krai,
      })
    );
  }, [getLegacyPoolMarketsData?.markets, krai]);

  return {
    isLoading: isGetMainAssetsLoading,
    data: totalXvsDistributedMantissa && { totalXvsDistributedMantissa },
  };
};

export default useGetLegacyPoolTotalXvsDistributed;
