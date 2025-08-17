'use client';

import Image from "next/image";

import { Section, Cell, List, Text, Avatar, Button } from '@telegram-apps/telegram-ui';
import { useTranslations } from 'next-intl';
import { initData } from '@telegram-apps/sdk-react';

import { Page } from '@/components/Page';

import "@/css/home.style.css"
import { Link } from "@/components/Link/Link";

export default function Home() {
  const t = useTranslations('');

  const user = initData.user();


  return (
    <Page back={false}>
      <div className='home-root'>
        <List className='header'>
          <Avatar src={user?.photo_url} size={28} className='header-avatar' />
          <h1 className='header-text'>{user?.first_name}</h1>
        </List>
        <List className='settings'>
          <div>
            <Image src="/shapes/polygon-1.svg" alt="polygon" width={80} height={40} className="polygons" />
            <p className="polygon-text-1">500</p>
          </div>
          <div>
            <Image src="/shapes/polygon-2.svg" alt="polygon" width={80} height={40} className="polygons" />
            <Link href="/pages/settings" className="polygon-text-2">Настройки</Link>
          </div>
        </List>
        <List className="home-container">
          <div className="image-container">
            <div className='home-image'>
              <Image src="/images/duck.svg" className='duck-image' alt="duck" width={100} height={100} />
            </div>
          </div>
          <div className="news-container">
            <div className="news-text-container">
              <p>НОВОСТИ🔥</p>
              <Button className="news-button">Читать</Button>
            </div>
            <div>
              <Image src="/icons/bolt.svg" alt="bolt" width={80} height={80} />
            </div>
          </div>
        </List>
      </div>
    </Page>
  );
}
