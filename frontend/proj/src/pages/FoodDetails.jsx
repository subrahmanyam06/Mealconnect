import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams, Link } from "react-router-dom";

function FoodDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [food, setFood] = useState(null);

    const getFood = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_API_URL}/${id}`);
            setFood(response.data.x);
        } catch (error) {
            alert("Error fetching food details");
        }
    };

    useEffect(() => {
        getFood();
    }, [id]);

    const deleteFood = async () => {
        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/${id}`);
            alert("Deleted successfully");
            navigate("/search");
        } catch (error) {
            alert("Error deleting food");
        }
    };

    if (!food) {
        return <div className="container"><h2>Loading...</h2></div>;
    }

    return (
        <div className="container">
            <h2>{food.foodName}</h2>

            {food.image && <img className="detailimg" src={food.image} alt={food.foodName} />}

            <div className="detailsbox">
                <p><b>Description:</b> {food.description}</p>
                <p><b>Food Type:</b> {food.foodType}</p>
                <p><b>Quantity:</b> {food.quantity}</p>
                <p><b>City:</b> {food.city}</p>
                <p><b>Address:</b> {food.address}</p>
                <p><b>Phone:</b> {food.phone}</p>
                <p><b>Valid Until:</b> {food.validUntil}</p>
            </div>

            <div className="detailbtns">
                <a href={`tel:${food.phone}`}>
                    <button>Call Donor</button>
                </a>

                <Link to={`/update/${food._id}`}>
                    <button>Update</button>
                </Link>

                <button onClick={deleteFood}>Delete</button>
            </div>
        </div>
    );
}

export default FoodDetails;