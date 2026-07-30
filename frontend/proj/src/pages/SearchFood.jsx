import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function SearchFood() {
    const [foods, setFoods] = useState([]);
    const [filteredFoods, setFilteredFoods] = useState([]);
    const [city, setCity] = useState("");

    const getFoods = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/`);
            setFoods(res.data.x);
            setFilteredFoods(res.data.x);
        } catch (error) {
            alert("Error fetching foods");
        }
    };

    useEffect(() => {
        getFoods();
    }, []);

    const searchFood = () => {
        const x = foods.filter((item) =>
            item.city.toLowerCase().includes(city.toLowerCase())
        );
        setFilteredFoods(x);
    };

    return (
        <div className="container">
            <h2>Search Food by City</h2>

            <div className="searchbox">
                <input
                    type="text"
                    placeholder="Enter city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />
                <button onClick={searchFood}>Search</button>
            </div>

            <div className="cards">
                {filteredFoods.length > 0 ? (
                    filteredFoods.map((item) => (
                        <div className="card" key={item._id}>
                            {item.image && <img src={item.image} alt={item.foodName} />}
                            <h3>{item.foodName}</h3>
                            <p>{item.foodType}</p>
                            <p>{item.quantity}</p>
                            <p>{item.city}</p>

                            <div className="cardbtns">
                                <Link to={`/food/${item._id}`}>
                                    <button>View</button>
                                </Link>

                                <Link to={`/update/${item._id}`}>
                                    <button>Update</button>
                                </Link>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No food items found</p>
                )}
            </div>
        </div>
    );
}

export default SearchFood;