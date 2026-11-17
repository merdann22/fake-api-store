import {getProduct} from '../../../../services/api';
import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import "./ProductSpecs.scss";

export default function ProductSpecs () {
    const {id} = useParams();

    const [product, setProduct] = useState([]);

    useEffect(() => {
        const loadProduct = async () => {
            const data = await getProduct(id);
            setProduct([data]);
        };
        loadProduct();
    },[id]);

    if (!product) {
        return <div>Loading...</div>;
    }

    return (

        <section className="pr-specs">
            <h2>Характеристики</h2>

            <div>
                <ul>
                    <li>Бренд</li>
                    <li>Артикул</li>
                    <li>Вес</li>
                    <li>Ширина</li>
                    <li>Высота</li>
                    <li>Глубина</li>
                    <li>Гарантия</li>
                    <li>Информация о доставке</li>
                </ul>

                <ul>
                    <li>{product.brand ?? "Не указан"}</li>
                    <li>{product.sku ?? "Не указан"}</li>
                    <li>{product.weight ?? "Не указан"}</li>
                    <li>{product.dimensions?.width ?? "Не указана"}</li>
                    <li>{product.dimensions?.height ?? "Не указана"}</li>
                    <li>{product.dimensions?.depth ?? "Не указана"}</li>
                    <li>{product.warrantyInformation ?? "Не указана"}</li>
                    <li>{product.shippingInformation ?? "Не указана"}</li>
                </ul>
            </div>
        </section>
    )
}