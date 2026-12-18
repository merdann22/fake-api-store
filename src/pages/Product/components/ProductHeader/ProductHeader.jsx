import Rating from "../../../../components/Rating/Rating";
import "./ProductHeader.scss";
import {useCart} from "../../../../context/CartContext";

export default function ProductHeader({product}) {

    const { items, addToCart, changeQuantity } = useCart();

    // Ищем в корзине товар, у которого id совпадает с id текущей карточки (product).
    // find проходит по массиву items и возвращает ПЕРВЫЙ элемент, для которого условие true.
    // Если такого товара нет, вернёт undefined.
    const cartItem = items.find((item) => item.id === product.id);


    return (
        <section className="info_pr">
                <div key={product.id} className="info-pr__container">
                    <img className="info-pr__image" src={product.thumbnail} alt={product.title}/>
                    <div className="info-pr__info">
                        <div className="info-pr__title">
                            <div>
                                <span>Категории: </span>
                                <button className="pr-card__counter-btn">
                                    {product.category}
                                </button>
                            </div>

                            <h1>
                                {product.title}
                            </h1>
                            <Rating rating={product.rating} />
                        </div>
                        <div className="info-pr__price">
                            <h1>
                                {product.price}$
                            </h1>
                            <span>{product.discountPercentage}%</span>
                            <span>{product.stock > 0 ? "В наличии" : "Нет в наличии"}</span>
                        </div>
                        <p className="info-pr__description">
                            {product.description}
                        </p>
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
                </div>

        </section>
    )
}