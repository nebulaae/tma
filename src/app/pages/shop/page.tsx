'use client';

import Image from 'next/image';

import { useTranslations } from 'next-intl';

import { Page } from '@/components/Page';
import { Button, Input, List } from '@telegram-apps/telegram-ui';

import "@/css/shop.style.css";
import { it } from 'node:test';

export default function Home() {
  const t = useTranslations('');

  const items = [
    {
      id: 1,
      image: '/images/product.svg',
      name: "Душевые перегородки",
      link: '',
    },
    {
      id: 2,
      image: '/images/product.svg',
      name: "Душевые перегородки",
      link: '',
    },
    {
      id: 3,
      image: '/images/product.svg',
      name: "Душевые перегородки",
      link: '',
    },
    {
      id: 4,
      image: '/images/product.svg',
      name: "Душевые перегородки",
      link: '',
    },
    {
      id: 5,
      image: '/images/product.svg',
      name: "Душевые перегородки",
      link: '',
    },
  ]

  return (
    <Page back={false}>
      <div className='shop-root'>
        <Input placeholder='Искать' className='search' />
        <List className='products'>
          {items.map((item) => (
            <div className='product-card' key={item.id}>
              <Image src={item.image} alt={item.name} width={130} height={130} className='product-image' />
              <p>{item.name}</p>
              <Button className='product-button'>Открыть</Button>
            </div>
          ))}
        </List>
      </div>
    </Page>
  );
}
