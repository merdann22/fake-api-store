import Rating from"../Rating/Rating"
import './ReviwsCard.scss';


const ReviewCard = ({review}) =>{
    const {reviewerName, rating, comment, date} = review;

    return (
        <section className="review-container">
            <div className="review-container__header">
                <div className="review-container__avatar">{reviewerName[0]}</div>
                <div className="review-container__user">
                    <h4 className="review-container__name">{reviewerName}</h4>
                    <Rating rating={rating}/>
                </div>

            </div>

            <p className="review-container__comment">{comment}</p>
            <span className="review-container__date">
                {new Date(date).toLocaleDateString('ru-RU')}
            </span>
        </section>
    )
}

export default ReviewCard;