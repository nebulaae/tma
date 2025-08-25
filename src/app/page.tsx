'use client';

import Image from "next/image";
import { Page } from '@/components/Page';
import { motion } from "framer-motion";
import { useTranslations } from 'next-intl';
import { Link } from "@/components/Link/Link";
import { initData } from '@telegram-apps/sdk-react';
import { List, Avatar, Button } from '@telegram-apps/telegram-ui';

import "@/css/home.style.css"

export default function Home() {
  const t = useTranslations('');

  const user = initData.user();


  return (
    <Page back={false}>
      <div className='home-root'>
        <List className='header'>
          <div className="header-container">
            <Image src="/shapes/polygon-3.svg" alt="polygon" width={80} height={40} className="polygons" draggable={false} />
            <div className="avatar-container">
              <Avatar src={user?.photo_url} size={28} className='header-avatar' />
              <h1 className='header-text'>{user?.first_name}</h1>
            </div>
          </div>
        </List>
        <List className='settings'>
          <motion.div whileTap={{ scale: 0.9 }}>
            <Image src="/shapes/polygon-1.svg" alt="polygon" width={80} height={40} className="polygons" draggable={false} />
            <p className="polygon-text-1">500</p>
          </motion.div>
          <motion.div whileTap={{ scale: 0.9 }}>

            <Image src="/shapes/polygon-2.svg" alt="polygon" width={80} height={40} className="polygons" draggable={false} />
            <Link href="/pages/settings" className="polygon-text-2">Настройки</Link>
          </motion.div>
        </List>
        <List className="home-container">
          <div className="image-container">
            <div />
            <motion.div
              whileTap={{ scale: 0.9 }}
              className='home-image'
            >
              <Image src="/images/duck.svg" className='duck-image' alt="duck" width={100} height={100} draggable={false} />
            </motion.div>
            <div
              className="icons-container"
            >
              <Image src="/icons/envelope.svg" alt="envelope" width={28} height={28} draggable={false} />
              <Image src="/icons/share.svg" alt="share" width={28} height={28} draggable={false} />
            </div>
          </div>
          <div className="news-container">
            <div className="news-text-container">
              <p>НОВОСТИ🔥</p>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="news-button">
                Читать
              </motion.button>
            </div>
            <div>
              <Image src="/icons/bolt.svg" alt="bolt" width={80} height={80} draggable={false} />
            </div>
          </div>
        </List>
      </div>
    </Page>
  );
}
