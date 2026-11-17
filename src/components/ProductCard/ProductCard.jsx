// ProductCard.jsx
import './ProductCard.scss';
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

function ProductCard({ product }) {
    const { items, addToCart, changeQuantity } = useCart();

    // Ищем в корзине товар, у которого id совпадает с id текущей карточки (product).
    // find проходит по массиву items и возвращает ПЕРВЫЙ элемент, для которого условие true.
    // Если такого товара нет, вернёт undefined.
    const cartItem = items.find((item) => item.id === product.id);

    return (
        <div className="pr-card">
            <Link to={`/product/${product.id}`} className="pr-card__link">
                <img
                    className="pr-card__image"
                    src={product.thumbnail}
                    alt={product.title}
                />
                <h3 className="pr-card__title">{product.title}</h3>
                <span className="pr-card__price">${product.price}</span>
            </Link>

            {cartItem ? (
                <div className="pr-card__counter">
                    <button
                        type="button"
                        className="pr-card__counter-btn"
                        onClick={() => changeQuantity(product.id, -1)}
                    >
                        −
                    </button>
                    <span className="pr-card__counter-value">{cartItem.quantity}</span>
                    <button
                        type="button"
                        className="pr-card__counter-btn"
                        onClick={() => changeQuantity(product.id, 1)}
                    >
                        +
                    </button>
                </div>
            ) : (
                <button
                    type="button"
                    className="pr-card__btn pr-card__btn--active"
                    onClick={() => addToCart(product)}
                >
                    В корзину
                </button>
            )}
        </div>
    );
}

export default ProductCard;