
import React from 'react';
import ReviewCard from '../../../../components/ReviewCard/ReviewCard';
import './ProductReviews.scss'

export default function ProductReviews({reviews}) {
    return (
        <section className="reviews-container">
            <h2>Отзывы</h2>
            {reviews.map((review, index) => (
                <ReviewCard key={index} review={review}/>
            ))}
        </section>
    )
}