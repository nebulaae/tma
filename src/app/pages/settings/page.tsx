'use client';

import { useTranslations } from 'next-intl';

import { Link } from '@/components/Link/Link';
import { Page } from '@/components/Page';

import "@/css/settings.style.css";
import Image from 'next/image';
import { initData } from '@telegram-apps/sdk-react';

export default function Home() {
    const t = useTranslations('');

    const user = initData.user();

    return (
        <Page back={true}>
            <div className='settings-root'>
                <div className='edit-container'>
                    <Image src="/icons/edit.svg" alt='edit' width={28} height={28} className='edit-button' />
                </div>
                <div className='user-data-container'>
                    <div className='icon-button-containers'>
                        <Image src="/icons/telegram.svg" alt='edit' width={20} height={20} />
                        <p>Канал</p>
                    </div>
                    <Image src={user?.photo_url!} alt='edit' width={96} height={96} className='user-avatar' />
                    <div className='icon-button-containers'>
                        <Image src="/icons/edit.svg" alt='edit' width={20} height={20} />
                        <p>Сайт</p>
                    </div>
                </div>
                <div className='bio-data-container'>
                    <p>ФИО</p>
                    <h1>{user?.first_name}</h1>
                    <div className='additional-block'>
                        <p>Бизнес-партнер: {user?.username}</p>
                    </div>
                    <div className='additional-data-container'>
                        <div>Пол</div>
                        <div>Возраст</div>
                        <div>Страна</div>
                    </div>
                </div>
                <div className='buttons-container'>
                    <div className='buttons-container-children'>
                        <div>
                            <Image src="/icons/money.svg" alt="money" width={60} height={60} />
                            <p>Вывод</p>
                        </div>
                        <Image src="/icons/arrow-left.svg" alt="money" width={20} height={20} />
                    </div>
                    <div className='buttons-container-children'>
                        <div>
                            <Image src="/icons/flag.svg" alt="money" width={60} height={60} />
                            <p>Старт</p>
                        </div>
                        <Image src="/icons/arrow-left.svg" alt="money" width={20} height={20} />
                    </div>
                    <div className='buttons-container-children'>
                        <div>
                            <Image src="/icons/faq.svg" alt="money" width={60} height={60} />
                            <p>FAQ</p>
                        </div>
                        <Image src="/icons/arrow-left.svg" alt="money" width={20} height={20} />
                    </div>
                    <div className='buttons-container-children'>
                        <div>
                            <Image src="/icons/support.svg" alt="money" width={60} height={60} />
                            <p>Поддержка</p>
                        </div>
                        <Image src="/icons/arrow-left.svg" alt="money" width={20} height={20} />
                    </div>
                </div>
                <div className='text-container'>
                    <p>Удалить аккаунт</p>
                    <p>Выйти</p>
                </div>
            </div>
        </Page>
    );
}
