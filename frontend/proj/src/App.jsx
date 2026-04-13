import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import AddFood from "./pages/AddFood";
import SearchFood from "./pages/SearchFood";
import FoodDetails from "./pages/FoodDetails";
import UpdateFood from "./pages/UpdateFood";

function App() {
  return (
    <div>
      <nav className="nav">
        <h2>MealConnect</h2>
        <div className="navlinks">
          <Link to="/">Home</Link>
          <Link to="/add">Donate Food</Link>
          <Link to="/search">Search Food</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddFood />} />
        <Route path="/search" element={<SearchFood />} />
        <Route path="/food/:id" element={<FoodDetails />} />
        <Route path="/update/:id" element={<UpdateFood />} />
      </Routes>
    </div>
  );
}

export default App;