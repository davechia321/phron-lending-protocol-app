/** @jsxImportSource @emotion/react */
import { Paper, Typography } from '@mui/material';
import BigNumber from 'bignumber.js';
import { useMemo } from 'react';

import {
  useGetBalanceOf,
  useGetLegacyPool,
  useGetLegacyPoolTotalXvsDistributed,
  useGetKredlyVaiVaultDailyRate,
} from 'clients/api';
import { EllipseAddress, Icon, LabeledProgressBar, TokenIcon } from 'components';
import useCopyToClipboard from 'hooks/useCopyToClipboard';
import { useGetLegacyPoolComptrollerContractAddress } from 'libs/contracts';
import { useGetToken } from 'libs/tokens';
import { useTranslation } from 'libs/translations';
import { useAccountAddress, useChainId } from 'libs/wallet';
import type { RewardDistributorDistribution, Token } from 'types';
import {
  convertMantissaToTokens,
  formatTokensToReadableValue,
  generateChainExplorerUrl,
} from 'utilities';

import { MINTED_XVS_MANTISSA } from '../constants';
import { useStyles } from '../styles';

interface HeaderProps {
  className?: string;
}

interface HeaderContainerProps {
  remainingDistributionMantissa: BigNumber;
  dailyXvsDistributedTokens: BigNumber;
  kredlyVaiVaultDailyRateMantissa: BigNumber;
  totalXvsDistributedMantissa: BigNumber;
  krai: Token;
}

export const HeaderUi: React.FC<HeaderProps & HeaderContainerProps> = ({
  className,
  remainingDistributionMantissa,
  dailyXvsDistributedTokens,
  kredlyVaiVaultDailyRateMantissa,
  totalXvsDistributedMantissa,
  krai,
}) => {
  const styles = useStyles();
  const { t } = useTranslation();
  const { chainId } = useChainId();

  const copy = useCopyToClipboard(t('interactive.copy.xvsAddress'));
  const copyAddress = () => copy(krai.address);

  const readableDailyDistribution = useMemo(() => {
    const kredlyVaiVaultDailyRateTokens = convertMantissaToTokens({
      value: kredlyVaiVaultDailyRateMantissa,
      token: krai,
    });

    const dailyDistribution = dailyXvsDistributedTokens.plus(kredlyVaiVaultDailyRateTokens);

    return formatTokensToReadableValue({
      value: dailyDistribution,
      token: krai,
    });
  }, [dailyXvsDistributedTokens, kredlyVaiVaultDailyRateMantissa, krai]);

  const readableRemainingDistribution = useMemo(
    () =>
      convertMantissaToTokens({
        value: remainingDistributionMantissa,
        token: krai,
        returnInReadableFormat: true,
      }),
    [remainingDistributionMantissa, krai],
  );

  const percentOfXvsDistributed = useMemo(
    () => totalXvsDistributedMantissa.dividedBy(MINTED_XVS_MANTISSA).multipliedBy(100).toNumber(),
    [totalXvsDistributedMantissa],
  );

  return (
    <Paper className={className} css={styles.headerRoot}>
      <div css={styles.addressContainer}>
        <TokenIcon token={krai} />

        <Typography
          // NOTE: disable functionality for now
          href={generateChainExplorerUrl({
            hash: krai.address,
            urlType: 'token',
            chainId,
          })}
          // href='#'
          target="_blank"
          rel="noreferrer"
          variant="small2"
          component="a"
          css={[styles.whiteText, styles.addressText]}
        >
          {/* <EllipseAddress address={krai.address} ellipseBreakpoint="xl" /> */}
          <EllipseAddress address={'0xb42097a978C1c5D3b87c3dF87b18Cbf59B393a29'} ellipseBreakpoint="xl" />
        </Typography>

        <div css={styles.copyIconContainer}>
          <Icon name="copy" onClick={copyAddress} css={styles.copyIcon} size={styles.iconSizeXl} />
        </div>
      </div>

      <div css={styles.slider}>
        <LabeledProgressBar
          css={styles.progressBar}
          min={1}
          max={100}
          step={1}
          value={percentOfXvsDistributed}
          ariaLabel={t('krai.progressBar')}
          greyLeftText={t('krai.dailyDistribution')}
          // NOTE: add static data for now
          // whiteLeftText={readableDailyDistribution}
          whiteLeftText={'0 KRAI'}
          greyRightText={t('krai.remaining')}
          // whiteRightText={readableRemainingDistribution}
          // NOTE: add static data for now
          whiteRightText={'0 KRAI'}
        />
      </div>
    </Paper>
  );
};

const Header: React.FC<HeaderProps> = ({ className }) => {
  const { accountAddress } = useAccountAddress();
  const krai = useGetToken({
    symbol: 'KRAI',
  });

  const { data: kredlyVaiVaultDailyRateData } = useGetKredlyVaiVaultDailyRate();

  const { data: getLegacyPoolData } = useGetLegacyPool({
    accountAddress,
  });

  const dailyXvsDistributedTokens = useMemo(
    () =>
      (getLegacyPoolData?.pool.assets || []).reduce((acc, asset) => {
        // Note: assets from the legacy pool only yield KRAI, hence why we only
        // take the first distribution token in consideration (which will
        // always be KRAI here)
        const supplyXvsDistribution = asset.supplyDistributions[0] as RewardDistributorDistribution;
        const borrowXvsDistribution = asset.borrowDistributions[0] as RewardDistributorDistribution;

        const dailyXvsDistributed = supplyXvsDistribution.dailyDistributedTokens.plus(
          borrowXvsDistribution.dailyDistributedTokens,
        );

        return acc.plus(dailyXvsDistributed);
      }, new BigNumber(0)),
    [getLegacyPoolData?.pool.assets],
  );

  const { data: legacyPoolTotalXvsDistributedData } = useGetLegacyPoolTotalXvsDistributed();

  const legacyPoolComptrollerContractAddress = useGetLegacyPoolComptrollerContractAddress();

  const { data: xvsRemainingDistributionData } = useGetBalanceOf(
    {
      token: krai!,
      accountAddress: legacyPoolComptrollerContractAddress || '',
    },
    {
      enabled: !!legacyPoolComptrollerContractAddress,
    },
  );

  return (
    <HeaderUi
      remainingDistributionMantissa={
        xvsRemainingDistributionData?.balanceMantissa || new BigNumber(0)
      }
      kredlyVaiVaultDailyRateMantissa={
        kredlyVaiVaultDailyRateData?.dailyRateMantissa || new BigNumber(0)
      }
      className={className}
      dailyXvsDistributedTokens={dailyXvsDistributedTokens}
      totalXvsDistributedMantissa={
        legacyPoolTotalXvsDistributedData?.totalXvsDistributedMantissa || new BigNumber(0)
      }
      krai={krai!}
    />
  );
};

export default Header;
