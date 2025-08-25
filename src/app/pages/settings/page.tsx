"use client"

import Image from 'next/image';

import { motion } from "framer-motion";
import { Page } from '@/components/Page';
import { useTranslations } from 'next-intl';
import { initData } from '@telegram-apps/sdk-react';

import "@/css/settings.style.css";
import { Modal, Placeholder } from '@telegram-apps/telegram-ui';
import { ModalHeader } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalHeader/ModalHeader';
export default function Settings() {
    const t = useTranslations('');
    const user = initData.user();
    return (
        <Page back={true}>
            <div className='settings-root'>
                <div className='edit-container'>
                    <motion.a
                        whileTap={{ scale: 0.9 }}
                        href='/pages/settings/edit'
                    >
                        <Image src="/icons/edit.svg" alt='edit' width={28} height={28} className='edit-button' />
                    </motion.a>
                </div>
                <div className='user-data-container'>
                    <Modal
                        className='setting-modal'
                        trigger={
                            <motion.div
                                whileTap={{ scale: 0.9 }}
                                className='icon-button-containers'
                            >
                                <Image src="/icons/telegram.svg" alt='edit' width={20} height={20} />
                                <p>Канал</p>
                            </motion.div>
                        }
                    >
                        <Placeholder
                            header="Введите ссылку чтобы добавить ваш канал"
                            className='setting-modal-placeholder'
                        >
                            <motion.input
                                whileTap={{ scale: 0.98 }}
                                type="text"
                                placeholder="ФИО"
                                className="data-input"
                            />
                        </Placeholder>
                    </Modal>

                    <Image src={user?.photo_url!} alt='edit' width={96} height={96} className='user-avatar' />
                    <Modal
                        className='setting-modal'
                        trigger={
                            <motion.div
                                whileTap={{ scale: 0.9 }}
                                className='icon-button-containers'
                            >
                                <Image src="/icons/edit.svg" alt='edit' width={20} height={20} />
                                <p>Сайт</p>
                            </motion.div>
                        }
                    >
                        <Placeholder
                            header="Введите ссылку чтобы добавить ваш сайт"
                            className='setting-modal-placeholder'
                        >
                            <motion.input
                                whileTap={{ scale: 0.98 }}
                                type="text"
                                placeholder="example.com"
                                className="data-input"
                            />
                        </Placeholder>
                    </Modal>
                </div>
                <div className='bio-data-container'>
                    <p>ФИО</p>
                    <h1>{user?.first_name}</h1>
                    <motion.div
                        whileTap={{ scale: 0.9 }}
                        className='additional-block'
                    >
                        <p>Бизнес-партнер: {user?.username}</p>
                    </motion.div>
                    <div className='additional-data-container'>
                        <Modal
                        
                            className='setting-modal'
                            trigger={
                                <motion.div
                                    whileTap={{ scale: 0.9 }}
                                    className='additional-data-container-children'
                                >
                                    Пол
                                </motion.div>
                            }
                        >   
                            <Placeholder
                                className='setting-modal-placeholder'
                            >
                                <motion.input
                                    whileTap={{ scale: 0.98 }}
                                    type="text"
                                    placeholder="example.com"
                                    className="data-input"
                                />
                            </Placeholder>
                        </Modal>
                        <Modal
                            className='setting-modal'
                            trigger={
                                <motion.div
                                    whileTap={{ scale: 0.9 }}
                                    className='additional-data-container-children'

                                >
                                    Возраст
                                </motion.div>
                            }
                        >
                            <Placeholder
                                className='setting-modal-placeholder'
                            >
                                <motion.input
                                    whileTap={{ scale: 0.98 }}
                                    type="text"
                                    placeholder="example.com"
                                    className="data-input"
                                />
                                <div className="buttons-container">
                                    <motion.button
                                        whileTap={{ scale: 0.98 }}
                                        className="cancel-button"
                                    >
                                        Отменить
                                    </motion.button>
                                    <motion.button
                                        whileTap={{ scale: 0.98 }}
                                        className="save-button"
                                    >
                                        Сохранить
                                    </motion.button>
                                </div>
                            </Placeholder>
                        </Modal>
                        <Modal
                            className='setting-modal'
                            trigger={
                                <motion.div
                                    whileTap={{ scale: 0.9 }}
                                    className='additional-data-container-children'

                                >
                                    Страна
                                </motion.div>
                            }
                        >
                            <Placeholder
                                className='setting-modal-placeholder'
                            >
                                <motion.input
                                    whileTap={{ scale: 0.98 }}
                                    type="text"
                                    placeholder="example.com"
                                    className="data-input"
                                />
                            </Placeholder>
                        </Modal>
                    </div>
                </div>
                <div className='buttons-container'>
                    <motion.div
                        whileTap={{ scale: 0.95 }}
                        className='buttons-container-children'
                    >
                        <div>
                            <Image src="/icons/money.svg" alt="money" width={60} height={60} />
                            <p>Вывод</p>
                        </div>
                        <Image src="/icons/arrow-left.svg" alt="money" width={20} height={20} />
                    </motion.div>
                    <motion.div
                        whileTap={{ scale: 0.95 }}
                        className='buttons-container-children'
                    >
                        <div> <Image src="/icons/flag.svg" alt="money" width={60} height={60} />
                            <p>Старт</p>
                        </div>
                        <Image src="/icons/arrow-left.svg" alt="money" width={20} height={20} />
                    </motion.div>
                    <motion.div
                        whileTap={{ scale: 0.95 }} className='buttons-container-children'
                    >
                        <div>
                            <Image src="/icons/faq.svg" alt="money" width={60} height={60} />
                            <p>FAQ</p>
                        </div>
                        <Image src="/icons/arrow-left.svg" alt="money" width={20} height={20} />
                    </motion.div>
                    <motion.div
                        whileTap={{ scale: 0.95 }}
                        className='buttons-container-children'
                    >
                        <div> <Image src="/icons/support.svg" alt="money" width={60} height={60} />
                            <p>Поддержка</p>
                        </div>
                        <Image src="/icons/arrow-left.svg" alt="money" width={20} height={20} />
                    </motion.div>
                </div>
                <div className='text-container'>
                    <p>Удалить аккаунт</p>
                    <p>Выйти</p>
                </div>
            </div>
        </Page >
    );
}