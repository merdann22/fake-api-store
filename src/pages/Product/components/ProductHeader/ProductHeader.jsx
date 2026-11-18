import Rating from "../../../../components/Rating/Rating";
import "./ProductHeader.scss";

export default function ProductHeader({product}) {

    return (
        <section className="info_pr">
                <div key={product.id} className="info-pr__container">
                    <img className="info-pr__image" src={product.thumbnail} alt={product.title}/>
                    <div className="info-pr__info">
                        <div className="info-pr__title">
                            <button>
                                {product.category}
                            </button>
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
                        <div className="info-pr__btn">
                            <button>В корзину</button>
                        </div>
                    </div>
                </div>

        </section>
    )
}