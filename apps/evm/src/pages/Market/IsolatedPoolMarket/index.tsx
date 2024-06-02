/** @jsxImportSource @emotion/react */
import { useParams } from 'react-router-dom';

import Market from '..';
import MarketLoader from '../MarketLoader';

const IsolatedPoolMarket: React.FC = () => {
  const { leTokenAddress, poolComptrollerAddress } = useParams();

  return (
    <MarketLoader
      poolComptrollerAddress={poolComptrollerAddress}
      leTokenAddress={leTokenAddress}
      isIsolatedPoolMarket
    >
      {marketProps => <Market {...marketProps} />}
    </MarketLoader>
  );
};

export default IsolatedPoolMarket;
