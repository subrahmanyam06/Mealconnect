import { useState } from "react";
import axios from "axios";

function AddFood() {
    const [form, setForm] = useState({
        foodName: "",
        description: "",
        foodType: "Veg",
        quantity: "",
        city: "",
        address: "",
        phone: "",
        image: "",
        validUntil: ""
    });

    const change = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const submit = async (e) => {
        e.preventDefault();

        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/`, form);
            alert("Food added successfully");

            setForm({
                foodName: "",
                description: "",
                foodType: "Veg",
                quantity: "",
                city: "",
                address: "",
                phone: "",
                image: "",
                validUntil: ""
            });
        } catch (error) {
            alert(error.response?.data?.message || "Error while adding food");
        }
    };

    return (
        <div className="container">
            <h2>Donate Food</h2>

            <form className="form" onSubmit={submit}>
                <input
                    type="text"
                    name="foodName"
                    placeholder="Food Name"
                    value={form.foodName}
                    onChange={change}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={change}
                ></textarea>

                <select
                    name="foodType"
                    value={form.foodType}
                    onChange={change}
                    required
                >
                    <option value="Veg">Veg</option>
                    <option value="Non-Veg">Non-Veg</option>
                </select>

                <input
                    type="text"
                    name="quantity"
                    placeholder="Quantity"
                    value={form.quantity}
                    onChange={change}
                    required
                />

                <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={form.city}
                    onChange={change}
                    required
                />

                <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={form.address}
                    onChange={change}
                    required
                />

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={change}
                    required
                />

                <input
                    type="text"
                    name="image"
                    placeholder="Image URL"
                    value={form.image}
                    onChange={change}
                    required
                />

                <input
                    type="text"
                    name="validUntil"
                    placeholder="Valid Until"
                    value={form.validUntil}
                    onChange={change}
                    required
                />

                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default AddFood;