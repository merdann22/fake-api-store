// createContext - общее хранилище, useContext - чтение из него,
// useState - состояние, useEffect - действие после изменения состояния.
import { createContext, useContext, useEffect, useState } from "react";

// Пустая "коробка" для данных корзины.
// Провайдер ниже положит в неё значения, а useCart() их достанет.
const CartContext = createContext();

// Компонент-обёртка: хранит корзину и раздаёт её всем вложенным компонентам.
// children - это <App />, который мы вкладываем в <CartProvider> в index.js.
export const CartProvider = ({ children }) => {

    // items - массив товаров { id, title, price, thumbnail, quantity }.
    // Начальное значение берём из localStorage, чтобы корзина не пропадала после перезагрузки.
    // try/catch защищает от повреждённого JSON, а || [] даёт пустой массив, если ключа нет.
    const [items, setItems] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("cart")) || [];
        } catch {
            return [];
        }
    });

    // Срабатывает при каждом изменении items (указан в массиве зависимостей).
    // Записывает корзину в localStorage, который хранит только строки, поэтому JSON.stringify.
    // Благодаря этому не нужно сохранять вручную в каждой функции ниже.
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(items));
    }, [items]);

    // Если товар уже в корзине, увеличиваем quantity на 1, если нет, добавляем с quantity: 1.
    // (prev) => ... даёт актуальный массив, поэтому быстрые клики не теряются.
    // Массив не меняем напрямую, а создаём новый через map и spread, иначе React не перерисует.
    const addToCart = (product) => {
        setItems((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [
                ...prev,
                {
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    thumbnail: product.thumbnail,
                    quantity: 1,
                },
            ];
        });
    };

    // delta - это +1 для кнопки "+" и -1 для кнопки "−".
    // map прибавляет delta нужному товару, остальные оставляет как есть.
    // filter убирает товары с quantity 0, поэтому при "−" на единице товар удаляется сам.
    const changeQuantity = (id, delta) => {
        setItems((prev) =>
            prev
                .map((item) =>
                    item.id === id ? { ...item, quantity: item.quantity + delta } : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    // Полностью удаляет товар из корзины (кнопка "Удалить").
    // filter возвращает новый массив без товара с этим id.
    // Остальные товары остаются нетронутыми.
    const removeFromCart = (id) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
    };

    // Эти значения считаются из items, поэтому в useState их хранить не нужно.
    // reduce сворачивает массив в одно число: sum - накопленный итог, 0 - начальное значение.
    // totalCount - сумма штук (для Header), totalPrice - сумма цен с учётом количества.
    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    // Provider кладёт объект value в контекст.
    // Любой компонент внутри провайдера получит эти данные и функции через useCart().
    // {children} - место, где отрисовывается всё вложенное содержимое.
    return (
        <CartContext.Provider
            value={{ items, addToCart, changeQuantity, removeFromCart, totalCount, totalPrice }}
        >
            {children}
        </CartContext.Provider>
    );
};

// Свой хук для удобства: вместо useContext(CartContext) пишем useCart().
// Использование: const { items, addToCart } = useCart();
// Работает только внутри <CartProvider>.
export const useCart = () => useContext(CartContext);