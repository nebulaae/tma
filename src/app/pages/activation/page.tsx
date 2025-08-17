'use client';

import { Section, Cell, Image, List } from '@telegram-apps/telegram-ui';
import { useTranslations } from 'next-intl';

import { Page } from '@/components/Page';
import { Link } from '@/components/Link/Link';

export default function Home() {
  const t = useTranslations('');

  return (
    <Page back={false}>
      <List>
        <Link className='bg-red-200' href="/">
          home
        </Link>
      </List>
    </Page>
  );
}
