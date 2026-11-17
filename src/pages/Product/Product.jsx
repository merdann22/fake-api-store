
import ProductHeader from "./components/ProductHeader/ProductHeader";
import ProductSpecs from "./components/ProductSpecs/ProductSpecs";

export default function Product () {

    return (
        <div className="info-product">
            <ProductHeader/>
            <ProductSpecs/>
        </div>
    );
}