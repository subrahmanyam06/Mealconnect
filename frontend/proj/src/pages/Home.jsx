import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="container">
            <h1>Welcome to MealConnect</h1>
            <p>Connecting surplus food with those in need</p>

            <div className="homebtns">
                <Link to="/add">
                    <button>Donate Food</button>
                </Link>

                <Link to="/search">
                    <button>Search Food</button>
                </Link>
            </div>
        </div>
    );
}

export default Home;