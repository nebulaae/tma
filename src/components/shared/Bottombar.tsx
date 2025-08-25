'use client';

import Image from 'next/image';

import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { List } from '@telegram-apps/telegram-ui';

import { Link } from '@/components/Link/Link';
import { Page } from '@/components/Page';
import { motion } from "framer-motion";

import "@/css/bottombar.style.css";

export const Bottombar = () => {
    const pathname = usePathname();
    const t = useTranslations('Bottombar');

    const items = [
        {
            id: 1,
            name: t("Activation"),
            icon: <Image alt="icon" width={40} height={40} src="/icons/activation.svg" className='icon' />,
            href: "/pages/activation"
        },
        {
            id: 2,
            name: t("Shop"),
            icon: <Image alt="icon" width={40} height={40} src="/icons/shop.svg" className='icon' />,
            href: "/pages/shop"
        },
        {
            id: 3,
            name: t("Home"),
            icon: <Image alt="icon" width={40} height={40} src="/icons/home.svg" className='icon' />,
            href: "/"
        },
        {
            id: 4,
            name: t("Invite"),
            icon: <Image alt="icon" width={40} height={40} src="/icons/invite.svg" className='icon' />,
            href: "/pages/invite"
        },
        {
            id: 5,
            name: t("Rating"),
            icon: <Image alt="icon" width={40} height={40} src="/icons/rating.svg" className='icon' />,
            href: "/pages/rating"
        }
    ]

    return (
        <Page back={false}>
            <div className="root">
                {items.map((item) => {
                    const textStyle = pathname === item.href ? 'text text-active' : 'text';

                    return (
                        <motion.div whileTap={{ scale: 0.9 }} key={item.id}>
                            <Link href={item.href} className='card'>
                                {item.icon}
                                <p className={textStyle}>{item.name}</p>
                            </Link>
                        </motion.div>
                    )
                })}
            </div>
        </Page>
    );
}
