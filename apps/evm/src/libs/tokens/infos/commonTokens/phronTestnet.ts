import crvLogo from 'libs/tokens/img/crv.svg';
import crvUsdLogo from 'libs/tokens/img/crvUsd.svg';
import ethLogo from 'libs/tokens/img/eth.svg';
import usdcLogo from 'libs/tokens/img/usdc.svg';
import usdtLogo from 'libs/tokens/img/usdt.svg';
import wbtcLogo from 'libs/tokens/img/wbtc.svg';
import wethLogo from 'libs/tokens/img/weth.svg';
import wstEthLogo from 'libs/tokens/img/wstEth.svg';
import MNTLogo from 'libs/tokens/img/mnt.svg';
// import xvsLogo from 'libs/tokens/img/krai.svg';
import kreiLogo from 'libs/tokens/img/krei.svg'
import type { Token } from 'types';
import PHRLogo from 'libs/tokens/img/phr.svg';

const phrToken: Token = {
  address: '0x0000000000000000000000000000000000000000',
  decimals: 18,
  symbol: 'PHR',
  asset: PHRLogo,
  isNative: true,
};

export const tokens: Token[] = [
  phrToken,
  {
    address: '0x7831486E707737A69e9fb3597abF3f710893F764',
    decimals: 18,
    symbol: 'KRAI',
    asset: kreiLogo,
  },
  {
    address: '0xcC42cbD04c91714a9E2bA488fe220AB3e2BeC644',
    decimals: 18,
    symbol: 'MNT',
    asset: MNTLogo,
  },
  {
    address: '0x77b12a8c4cCfa7Df4fdBC0f05FcEf0fb38C04fe7',
    decimals: 18,
    symbol: 'WETH',
    asset: wethLogo,
  },
  {
    address: '0x6370e48B5768334C590FaAe589CeCe875DB9a3C8',
    decimals: 6,
    symbol: 'USDC',
    asset: usdcLogo,
  },
];
