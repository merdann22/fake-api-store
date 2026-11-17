
import { FaStar } from "react-icons/fa";
import  './Rating.scss'

const Rating = ({ rating }) => {
    return (
        <div className="rating">
            {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                    key={star}
                    className={star <= Math.round(rating) ? "active" : ""}
                />
            ))}

            <span>{rating}</span>
        </div>
    );
};

export default Rating;
