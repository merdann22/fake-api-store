import {getProduct} from '../../services/api';
import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import ProductHeader from "./components/ProductHeader/ProductHeader";
import ProductSpecs from "./components/ProductSpecs/ProductSpecs";
import ProductReviews from "./components/ProductReviews/ProductReviews";
import SimilarProducts from "./components/SimilarProducts/SimilarProducts";
import './Product.scss'

export default function Product () {

    const {id} = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        const loadProduct = async () => {
            const data = await getProduct(id);
            setProduct(data);
        };
        loadProduct();
    }, [id]);

    if (!product) {
        return <div>Loading...</div>;
    }

    return (
        <div className="info-product">
            <ProductHeader  product={product}/>
            <div className="info-product__flex">
                <ProductSpecs  product={product}/>
                <ProductReviews  reviews={product.reviews}/>
            </div>
            <SimilarProducts category={product.category} currentId={product.id}/>
        </div>
    );
}