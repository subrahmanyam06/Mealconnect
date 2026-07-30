import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function UpdateFood() {
    const { id } = useParams();
    const navigate = useNavigate();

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

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setForm((prev) => ({ ...prev, image: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const getFood = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_API_URL}/${id}`);
            setForm(response.data.x);
        } catch (error) {
            alert("Error fetching food data");
        }
    };

    useEffect(() => {
        getFood();
    }, [id]);

    const updateFood = async (e) => {
        e.preventDefault();

        try {
            await axios.put(`${import.meta.env.VITE_API_URL}/${id}`, form);
            alert("Updated successfully");
            navigate(`/food/${id}`);
        } catch (error) {
            alert(error.response?.data?.message || "Error updating food");
        }
    };

    return (
        <div className="container">
            <h2>Update Food</h2>

            <form className="form" onSubmit={updateFood}>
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

                <div className="file-input-group">
                    <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Upload Food Image:</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                    />
                    {form.image && (
                        <div style={{ marginTop: "10px" }}>
                            <img src={form.image} alt="Preview" style={{ maxWidth: "150px", maxHeight: "150px", borderRadius: "8px" }} />
                        </div>
                    )}
                </div>

                <input
                    type="text"
                    name="validUntil"
                    placeholder="Valid Until"
                    value={form.validUntil}
                    onChange={change}
                    required
                />

                <button type="submit">Update</button>
            </form>
        </div>
    );
}

export default UpdateFood;