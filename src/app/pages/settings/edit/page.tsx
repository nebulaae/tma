"use client";

import Image from "next/image";

import { motion } from "framer-motion";
import { Page } from "@/components/Page";
import { useEffect, useState } from "react";
import { initData } from "@telegram-apps/sdk-react";

import "@/css/edit.style.css";

interface User {
    id: string;
    fullname?: string;
    username?: string;
    email?: string;
    bio?: string;
    password?: string;
    avatar?: string;
    gender?: string;
    age?: number;
    language?: string;
    pin?: string;
}

export default function Edit() {
    const tgUser = initData.user(); // Telegram mini app user
    const [user, setUser] = useState<User | null>(null);
    const [original, setOriginal] = useState<User | null>(null);

    useEffect(() => {
        if (!tgUser) return;

        const fetchUser = async () => {
            const res = await fetch(`http://localhost:5000/api/profile/${tgUser.id}`);
            if (res.ok) {
                const data = await res.json();
                setUser(data);
                setOriginal(data);
            } else {
                // If user not found, create with Telegram info
                const newUser: User = {
                    id: tgUser.id.toString(),
                    fullname: tgUser.first_name + " " + (tgUser.last_name || ""),
                    username: tgUser.username || "",
                    avatar: tgUser.photo_url || "",
                    email: "",
                };
                setUser(newUser);
                setOriginal(newUser);
            }
        };
        fetchUser();
    }, [tgUser]);

    const handleSave = async () => {
        if (!user) return;
        const res = await fetch(`http://localhost:5000/api/profile/${user.id}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user),
        });
        if (res.ok) {
            const updated = await res.json();
            setUser(updated);
            setOriginal(updated);
            alert("✅ Изменения сохранены");
        }
    };

    const handleCancel = () => {
        setUser(original);
    };

    return (
        <Page back={true}>
            <div className="edit-root">
                <a href="/pages/settings" className="back-to-settings-container">
                    <Image src="/icons/left.svg" alt="edit" width={18} height={18} />
                    <h1>Редактировать профиль</h1>
                    <div />
                </a>

                <div className="personal-data-form-container">
                    <p>Личные данные</p>
                    <motion.input
                        whileTap={{ scale: 0.98 }}
                        type="text"
                        placeholder="Имя пользователя"
                        className="data-input"
                        value={user?.username || ""}
                        onChange={(e) => setUser({ ...user!, username: e.target.value })}
                    />
                    <motion.input
                        whileTap={{ scale: 0.98 }}
                        type="text"
                        placeholder="Канал"
                        className="data-input"
                        value={user?.fullname || ""}
                        onChange={(e) => setUser({ ...user!, fullname: e.target.value })}
                    />
                    <motion.input
                        whileTap={{ scale: 0.98 }}
                        type="email"
                        placeholder="Ваша почта"
                        className="data-input"
                        value={user?.email || ""}
                        onChange={(e) => setUser({ ...user!, email: e.target.value })}
                    />

                    <div className="data-form-row">
                        <motion.select
                            whileTap={{ scale: 0.98 }}
                            value={user?.gender || "gender"}
                            onChange={(e) => setUser({ ...user!, gender: e.target.value })}
                            className="data-input-select"
                        >
                            <option value="gender" disabled hidden>
                                Пол
                            </option>
                            <option>Мужской</option>
                            <option>Женский</option>
                        </motion.select>
                        <motion.input
                            whileTap={{ scale: 0.98 }}
                            type="number"
                            placeholder="Возраст"
                            className="data-input"
                            value={user?.age || ""}
                            onChange={(e) => setUser({ ...user!, age: Number(e.target.value) })}
                        />
                        <motion.select
                            whileTap={{ scale: 0.98 }}
                            value={user?.language || "Русский"}
                            onChange={(e) => setUser({ ...user!, language: e.target.value })}
                            className="data-input-select"
                        >
                            <option>Русский</option>
                            <option>English</option>
                        </motion.select>
                    </div>

                    <p>Данные входа</p>
                    <motion.input
                        whileTap={{ scale: 0.98 }}
                        type="password"
                        placeholder="Пароль"
                        className="data-input"
                        value={user?.password || ""}
                        onChange={(e) => setUser({ ...user!, password: e.target.value })}
                    />
                    <motion.input
                        whileTap={{ scale: 0.98 }}
                        type="number"
                        placeholder="Pin (для операций)"
                        className="data-input"
                        value={user?.pin || ""}
                        onChange={(e) => setUser({ ...user!, pin: e.target.value })}
                    />

                    <div className="buttons-container">
                        <motion.button
                            whileTap={{ scale: 0.98 }}
                            className="cancel-button"
                            onClick={handleCancel}
                        >
                            Отменить
                        </motion.button>
                        <motion.button
                            whileTap={{ scale: 0.98 }}
                            className="save-button"
                            onClick={handleSave}
                        >
                            Сохранить
                        </motion.button>
                    </div>
                </div>
            </div>
        </Page>
    );
}
