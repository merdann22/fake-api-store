import {useEffect, useState} from "react";
import {getProductsByCategory} from "../../../../services/api";
import {Autoplay, Pagination} from "swiper/modules";
import {Swiper, SwiperSlide} from "swiper/react";
import './SimilarProducts.scss'
import ProductCard from "../../../../components/ProductCard/ProductCard";

export default function SimilarProducts({category, currentId}) {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const load = async () => {
            const data = await getProductsByCategory(category);
            setProducts(data.products.filter((item) => item.id !== currentId));
        };
        load();
    }, [category, currentId]);

    if (products.length === 0) return null;

    return (
        <section className="similar">
            <h2>Похожие товары</h2>
            <Swiper
                modules={[Autoplay, Pagination]}
                pagination={{clickable: true}}
                loop={products.length > 2}
                autoplay={{
                    delay: 5000,
                    pauseOnMouseEnter: true,
                    disableOnInteraction: false,
                }}
                spaceBetween={20}
                slidesPerView={10}
            >
                {products.map((product) => (
                    <SwiperSlide key={product.id}>
                        <ProductCard product={product}/>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}