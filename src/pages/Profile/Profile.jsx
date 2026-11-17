import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getCurrentUser } from "../../services/api";
import "./Profile.scss";

export default function Profile() {
    // Всё нужное берём из контекста одним вызовом
    const { token, logout } = useAuth();

    // null = данные ещё не пришли; потом здесь будет объект пользователя
    const [user, setUser] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        getCurrentUser(token)
            .then((data) => setUser(data))
            .catch(() => setError("Не удалось загрузить профиль"));
    }, [token]);

    // Состояния страницы: ошибка, загрузка, данные
    if (error) return <p>{error}</p>;
    if (!user) return <p>Загрузка...</p>;

    return (
        <section className="profile">
            <h1>Profile</h1>
            <img src={user.image} alt={user.username} />
            <p>{user.firstName} {user.lastName}</p>
            <p>{user.username}</p>
            <button onClick={logout}>Выйти</button>
        </section>
    );
}