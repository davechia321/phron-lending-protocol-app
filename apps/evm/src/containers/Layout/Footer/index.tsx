import { useGetToken } from 'libs/tokens';
import { useTranslation } from 'libs/translations';
import { useChainId } from 'libs/wallet';
import { generateChainExplorerUrl } from 'utilities';

import { Link } from '../../Link';
import { IconLink } from './IconLink';
import {
  KREDLY_DISCORD_URL,
  KREDLY_DOC_URL,
  KREDLY_GITHUB_URL,
  KREDLY_MEDIUM_URL,
  KREDLY_TELEGRAM_URL,
  KREDLY_TWITTER_URL,
} from './constants';

export const Footer: React.FC = () => {
  const { chainId } = useChainId();
  const { t } = useTranslation();

  const krai = useGetToken({
    symbol: 'KRAI',
  });

  return (
    <footer className="bg-background p-4 sm:flex sm:h-14 sm:flex-none sm:items-center sm:justify-end sm:space-x-6 md:px-6 xl:px-10">
      {/* <Link className="text-offWhite mb-4 block text-sm underline sm:mb-0" href={KREDLY_DOC_URL}>
        {t('footer.links.documentation')}
      </Link>

      <div className="bg-lightGrey hidden h-full w-[1px] sm:block" />

      <div className="flex flex-none items-center">
        <IconLink
          href={
            krai &&
            generateChainExplorerUrl({
              hash: krai.address,
              urlType: 'token',
              chainId,
            })
          }
          iconName="kredly"
        />
        <IconLink iconName="discord" href={KREDLY_DISCORD_URL} />
        <IconLink iconName="telegram" href={KREDLY_TELEGRAM_URL} />
        <IconLink iconName="twitter" href={KREDLY_TWITTER_URL} />
        <IconLink iconName="medium" href={KREDLY_MEDIUM_URL} />
        <IconLink iconName="github" href={KREDLY_GITHUB_URL} />
      </div> */}
    </footer>
  );
};
