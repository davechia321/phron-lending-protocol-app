import GovernorBravoDelegateAbi from "./externalAbis/GovernorBravoDelegateAbi.json"
import JumpRateModelV2Abi from "./externalAbis/JumpRateModelV2Abi.json"
import RewardsDistributorAbi from "./externalAbis/RewardsDistributorAbi.json"
import XVSProxyOFTDest from "./externalAbis/XVSProxyOFTDest.json"
import XVSProxyOFTSrc from "./externalAbis/XVSProxyOFTSrc.json"
import XvsTokenMultichainAbi from "./externalAbis/XvsTokenMultichainAbi.json"
import LegacyPoolComptrollerAbi from "./externalAbis/LegacyPoolComptroller.json"
import VTreasuryAbi from "./externalAbis/VTreasury.json"
import VTreasuryV8Abi from "./externalAbis/VTreasuryV8.json"
import JumpRateModelAbi from "./externalAbis/JumpRateModel.json"
import KredlyLensAbi from "./externalAbis/KredlyLens.json"
import Bep20Abi from "./externalAbis/Bep20.json"
import PrimeAbi from "./externalAbis/Prime.json"
import VaiAbi from "./externalAbis/VAI.json"
import VaiControllerAbi from "./externalAbis/VAIController.json"
import VrtAbi from "./externalAbis/VRT.json"
import VrtConverterAbi from "./externalAbis/VRTConverter.json"
import XvsAbi from "./externalAbis/XVS.json"
import XvsVestingAbi from "./externalAbis/XVSVesting.json"
import VaiVaultAbi from "./externalAbis/VAIVault.json"
import XvsStoreAbi from "./externalAbis/XVSStore.json"
import XvsVaultAbi from "./externalAbis/XVSVault.json"
import { ethers, type ContractInterface } from 'ethers';

import { ChainId } from 'types';

// TODO: replace with the package ABI once it gets added
import IsolatedPoolsComptrollerNtgCompatible from './externalAbis/Comptroller_NTG.json';
import MaximillionAbi from './externalAbis/Maximillion.json';
import multicall3Abi from './externalAbis/Multicall3.json';
import NativeTokenGatewayAbi from './externalAbis/NativeTokenGateway.json';
import pancakePairV2Abi from './externalAbis/PancakePairV2.json';
import vBnbAbi from './externalAbis/VBnb.json';
import XsequenceMulticall from './externalAbis/XsequenceMulticall.json';

// from abi folder
import ResilientOracle from './abis/ResilientOracle.json';
import PoolLens from "./abis/PoolLens.json";
import PoolRegistry from "./abis/PoolRegistry.json";
import SwapRouter from "./abis/swapRouter.json";
import LeToken20 from './abis/LeTokenImpl.json';

const Address0 = ethers.constants.AddressZero;
export interface UniqueContractConfig {
  name: string;
  abi: ContractInterface;
  address: Partial<{
    [chainId in ChainId]: string;
  }>;
}

export interface GenericContractConfig {
  name: string;
  abi: ContractInterface;
}

export interface SwapRouterContractConfig {
  name: string;
  abi: ContractInterface;
  address: Partial<{
    [chainId in ChainId]: {
      [comptrollerContractAddress: string]: string;
    };
  }>;
}

export type ContractConfig =
  | UniqueContractConfig
  | GenericContractConfig
  | SwapRouterContractConfig;


export const contracts: ContractConfig[] = [
  // Unique contracts
  {
    name: 'KredlyLens',
    abi: KredlyLensAbi,
    address: {
    },
  },
  {
    name: 'PoolLens',
    abi: PoolLens.abi,
    address: {
      [ChainId.PHRON_TESTNET]: PoolLens.address,
    },
  },
  {
    name: 'PoolRegistry',
    abi: PoolRegistry.abi,
    address: {
      [ChainId.PHRON_TESTNET]: PoolRegistry.address,
    },
  },
  {
    name: 'LegacyPoolComptroller',
    abi: LegacyPoolComptrollerAbi,
    address: {
    },
  },
  {
    name: 'VaiController',
    abi: VaiControllerAbi,
    address: {
    },
  },
  {
    name: 'VaiVault',
    abi: VaiVaultAbi,
    address: {
    },
  },
  {
    name: 'XvsTokenMultichain',
    abi: XvsTokenMultichainAbi,
    address: {
    },
  },
  {
    name: 'XvsVault',
    abi: XvsVaultAbi,
    address: {
    },
  },
  {
    name: 'XvsStore',
    abi: XvsStoreAbi,
    address: {
    },
  },
  {
    name: 'GovernorBravoDelegate',
    abi: GovernorBravoDelegateAbi,
    address: {
      [ChainId.BSC_TESTNET]:
        Address0,
      [ChainId.BSC_MAINNET]:
        Address0,
    },
  },
  {
    name: 'XvsVesting',
    abi: XvsVestingAbi,
    address: {
      [ChainId.BSC_TESTNET]: Address0,
      [ChainId.BSC_MAINNET]: Address0,
    },
  },
  {
    name: 'VrtConverter',
    abi: VrtConverterAbi,
    address: {
      [ChainId.BSC_TESTNET]: Address0,
      [ChainId.BSC_MAINNET]: Address0,
    },
  },
  {
    name: 'Maximillion',
    abi: MaximillionAbi,
    address: {
      [ChainId.BSC_TESTNET]: '0xF3a34e06015e019D6154a0f1089f695B27122f50',
      [ChainId.BSC_MAINNET]: '0x5efA1e46F4Fd738FF721F5AebC895b970F13E8A1',
    },
  },
  {
    name: 'XsequenceMulticall',
    abi: XsequenceMulticall,
    address: {
      [ChainId.BSC_MAINNET]: '0xd130B43062D875a4B7aF3f8fc036Bc6e9D3E1B3E',
      [ChainId.BSC_TESTNET]: '0xd130B43062D875a4B7aF3f8fc036Bc6e9D3E1B3E',
      [ChainId.ETHEREUM]: '0xd130B43062D875a4B7aF3f8fc036Bc6e9D3E1B3E',
      [ChainId.SEPOLIA]: '0xd130B43062D875a4B7aF3f8fc036Bc6e9D3E1B3E',
      [ChainId.OPBNB_MAINNET]: '0x3E5f527Adf40B65Fcbb4918e6507ecB89AF7Cdf5',
      [ChainId.OPBNB_TESTNET]: '0x2f536ab5b6213f8ba8aE6C3C509EDDf82c234519',
      [ChainId.MANTLE_TESTNET]: '0x2f536ab5b6213f8ba8aE6C3C509EDDf82c234519',
      [ChainId.PHRON_TESTNET]: '0xB99B02cAfb8Ee9314519a0037299fe4ff4E91a30',
    },
  },
  {
    name: 'Multicall3',
    abi: multicall3Abi,
    address: {
      [ChainId.BSC_TESTNET]: '0xca11bde05977b3631167028862be2a173976ca11',
      [ChainId.BSC_MAINNET]: '0xca11bde05977b3631167028862be2a173976ca11',
      [ChainId.SEPOLIA]: '0xca11bde05977b3631167028862be2a173976ca11',
      [ChainId.OPBNB_MAINNET]: '0xca11bde05977b3631167028862be2a173976ca11',
      [ChainId.OPBNB_TESTNET]: '0xca11bde05977b3631167028862be2a173976ca11',
      [ChainId.MANTLE_TESTNET]: '0xca11bde05977b3631167028862be2a173976ca11',
      [ChainId.PHRON_TESTNET]: '0xca11bde05977b3631167028862be2a173976ca11',
    },
  },
  {
    name: 'ResilientOracle',
    abi: ResilientOracle.abi,
    address: {
      [ChainId.MANTLE_TESTNET]: ResilientOracle.address,
      [ChainId.PHRON_TESTNET]: ResilientOracle.address,
    },
  },
  {
    name: 'Prime',
    abi: PrimeAbi,
    address: {
    },
  },
  {
    name: 'VTreasury',
    abi: VTreasuryAbi,
    address: {
    },
  },
  {
    name: 'VTreasuryV8',
    abi: VTreasuryV8Abi,
    address: {
    },
  },
  {
    name: 'XVSProxyOFTDest',
    abi: XVSProxyOFTDest,
    address: {
    },
  },
  {
    name: 'XVSProxyOFTSrc',
    abi: XVSProxyOFTSrc,
    address: {
    },
  },
  // Generic Contracts
  {
    name: 'IsolatedPoolComptroller',
    abi: IsolatedPoolsComptrollerNtgCompatible,
  },
  {
    name: 'JumpRateModel',
    abi: JumpRateModelAbi,
  },
  {
    name: 'JumpRateModelV2',
    abi: JumpRateModelV2Abi,
  },
  {
    name: 'RewardsDistributor',
    abi: RewardsDistributorAbi,
  },
  {
    name: 'LeToken20',
    abi: LeToken20.abi,
  },
  {
    name: 'VBnb',
    abi: vBnbAbi,
  },
  {
    name: 'Bep20',
    abi: Bep20Abi,
  },
  {
    name: 'Xvs',
    abi: XvsAbi,
  },
  {
    name: 'Vai',
    abi: VaiAbi,
  },
  {
    name: 'Vrt',
    abi: VrtAbi,
  },
  {
    name: 'PancakePairV2',
    abi: pancakePairV2Abi,
  },
  // SwapRouter contract
  {
    name: 'SwapRouter',
    abi: SwapRouter.abi,
    address: {
      [ChainId.BSC_TESTNET]: {},
      [ChainId.BSC_MAINNET]: {},
      [ChainId.OPBNB_MAINNET]: {},
      [ChainId.OPBNB_TESTNET]: {},
      [ChainId.ETHEREUM]: {},
      [ChainId.SEPOLIA]: {},
      [ChainId.MANTLE_TESTNET]: {},
      [ChainId.PHRON_TESTNET]: {}
    },
  },
  // NativeTokenGateway contract addresses for each supported pool
  {
    // TODO: replace with package addresses once they have been added
    name: 'NativeTokenGateway',
    abi: NativeTokenGatewayAbi,
    address: {
      [ChainId.BSC_TESTNET]: {},
      [ChainId.BSC_MAINNET]: {},
      [ChainId.OPBNB_MAINNET]: {},
      [ChainId.OPBNB_TESTNET]: {},
      [ChainId.ETHEREUM]: {},
      [ChainId.SEPOLIA]: {},
      [ChainId.PHRON_TESTNET]: {},
    },
  },
];
