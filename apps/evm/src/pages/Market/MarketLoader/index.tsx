/** @jsxImportSource @emotion/react */
import { Navigate } from 'react-router-dom';

import { useGetAsset } from 'clients/api';
import { Spinner } from 'components';
import { routes } from 'constants/routing';
import { useAccountAddress } from 'libs/wallet';
import type { Asset } from 'types';

export interface MarketLoaderProps {
  children: (props: {
    asset: Asset;
    isIsolatedPoolMarket: boolean;
    poolComptrollerAddress: string;
  }) => React.ReactNode;
  poolComptrollerAddress?: string;
  leTokenAddress?: string;
  isIsolatedPoolMarket?: boolean;
}

export const MarketLoader: React.FC<MarketLoaderProps> = ({
  poolComptrollerAddress,
  leTokenAddress,
  isIsolatedPoolMarket = false,
  children,
}) => {
  const { accountAddress } = useAccountAddress();

  const { data: getAssetData, isLoading: isGetAssetLoading } = useGetAsset({
    leTokenAddress,
    accountAddress,
  });
  const asset = getAssetData?.asset;
  const isLeTokenAddressInvalid = !isGetAssetLoading && !asset;

  // Redirect to dashboard page if params are invalid
  if (isLeTokenAddressInvalid || !poolComptrollerAddress) {
    return <Navigate to={routes.dashboard.path} />;
  }

  if (!asset) {
    return <Spinner />;
  }

  return <>{children({ asset, isIsolatedPoolMarket, poolComptrollerAddress })}</>;
};

export default MarketLoader;
