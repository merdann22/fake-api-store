// useCart - наш хук из CartContext, через него берём данные и функции корзины.
// Путь "../../context/CartContext" зависит от того, где лежит этот файл, поправь под свою структуру.
// Без <CartProvider> в index.js хук вернёт undefined и страница упадёт с ошибкой.
import { useCart } from "../../context/CartContext";

const Cart = () => {
    // Достаём из контекста только то, что нужно этой странице (деструктуризация).
    // items - массив товаров, changeQuantity - изменить количество на +1 или -1.
    // removeFromCart - удалить товар целиком, totalPrice - уже посчитанная итоговая сумма.
    const { items, changeQuantity, removeFromCart, totalPrice } = useCart();

    // Ранний возврат: если корзина пустая, показываем сообщение и дальше код не выполняется.
    // Так не нужно оборачивать весь JSX ниже в условие.
    // Когда добавим товар, items изменится, и React сам перерисует страницу.
    if (items.length === 0) return <p>Корзина пуста</p>;

    return (
        <div className="cart">
            {/* map превращает каждый товар из массива в блок разметки.
                key - уникальный id товара, он нужен React, чтобы понимать,
                какой именно элемент списка изменился, и не перерисовывать все. */}
            {items.map((item) => (
                <div className="cart__item" key={item.id}>

                    {/* Картинка и название берутся из полей товара, которые мы
                        сохранили в addToCart (thumbnail, title). */}
                    <img src={item.thumbnail} alt={item.title} className="cart__img" />
                    <span className="cart__title">{item.title}</span>

                    {/* Счётчик: "−" вызывает changeQuantity(id, -1), "+" вызывает changeQuantity(id, 1).
                        Стрелочная функция () => нужна, чтобы вызов произошёл по клику,
                        а не сразу при отрисовке. Когда количество дойдёт до 0,
                        контекст сам удалит товар, поэтому отдельная проверка не нужна. */}
                    <div className="cart__counter">
                        <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                    </div>

                    {/* Стоимость позиции = цена * количество, и пересчитывается сама при каждом клике.
                        toFixed(2) оставляет две цифры после запятой (74.9 станет 74.90).
                        Знак $ перед { } - это просто текст, а не часть JavaScript. */}
                    <span className="cart__price">
                        ${(item.price * item.quantity).toFixed(2)}
                    </span>

                    {/* Удаляет товар целиком, независимо от количества. */}
                    <button onClick={() => removeFromCart(item.id)}>Удалить</button>
                </div>
            ))}

            {/* Итоговая сумма всей корзины. Её считает CartContext (totalPrice),
                здесь мы только выводим результат и округляем до двух знаков. */}
            <div className="cart__total">Итого: ${totalPrice.toFixed(2)}</div>
        </div>
    );
};

// Экспорт по умолчанию, поэтому в Router импортируем без фигурных скобок:
// import Cart from "./pages/Cart";
export default Cart;