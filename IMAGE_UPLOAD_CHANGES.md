# Image Upload Feature (Base64 Encoding & Decoding) Documentation

## Overview

Instead of requiring users to input an external Image URL string, the application now allows users to select and upload image files directly from their local device (or camera). 

The image file is converted into a **Base64 encoded Data URL string** on the frontend, transmitted as JSON to the backend server, stored as a string in MongoDB Atlas, and natively decoded and rendered by HTML `<img>` tags on the client.

---

## Technical Mechanism: How Encoding & Decoding Works

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Frontend as React App (AddFood / UpdateFood)
    participant Backend as Express Server
    participant DB as MongoDB Atlas
    participant View as React UI (SearchFood / FoodDetails)

    User->>Frontend: Selects Image File (<input type="file">)
    Frontend->>Frontend: FileReader.readAsDataURL(file) -> Converts file to Base64 String
    Frontend->>Backend: POST / PUT JSON payload { foodName, ..., image: "data:image/png;base64,..." }
    Backend->>DB: Stores document with Base64 image string
    DB-->>Backend: Saved
    Backend-->>Frontend: 200 OK Response
    View->>Backend: GET /
    Backend-->>View: Returns food objects with Base64 image strings
    View->>User: HTML <img src="data:image/png;base64,..."> decodes and renders image automatically
```

### 1. Encoding (Client-side)
When a user picks a file, the `FileReader` Web API reads the file buffer asynchronously using `readAsDataURL(file)`. It generates a string in the Data URL format:
`data:[<mediatype>][;base64],<data>`
*Example:* `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD...`

### 2. Storage (Database)
The Base64 Data URL is saved directly as a `String` field inside the MongoDB document schema.

### 3. Decoding (Rendering)
Browsers natively decode Data URLs passed to the `src` attribute of `<img>` tags (`<img src={food.image} />`). No external cloud storage bucket (like S3 or Cloudinary) is required.

---

## Detailed Code Changes by File

### 1. `backend/Schema.js`

#### Purpose of Change
Added the `image` field back to the Mongoose schema as a `String` type so MongoDB can store the Base64 Data URL string.

```javascript
import mongoose from "mongoose";

const foods = new mongoose.Schema(
    {
        foodName: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            trim: true
        },
        foodType: {
            type: String,
            required: true,
            enum: ["Veg", "Non-Veg"]
        },
        quantity: {
            type: String,
            required: true,
            trim: true
        },
        city: {
            type: String,
            required: true,
            trim: true
        },
        address: {
            type: String,
            required: true,
            trim: true
        },
        phone: {
            type: String,
            required: true,
            trim: true
        },
        image: {
            type: String
        },
        validUntil: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true,
        collection: "mealconnect"
    }
);

const food = mongoose.model("Food", foods);

export default food;
```

---

### 2. `backend/server.js`

#### Purpose of Change
Increased the Express body parser limit from default `100kb` to `10mb`. Base64-encoded strings increase binary image file size by ~33%, so allowing payloads up to `10mb` ensures larger photos don't throw `413 Payload Too Large` errors.

```javascript
// BEFORE:
// app.use(express.json());

// AFTER:
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
```

---

### 3. `frontend/proj/src/pages/AddFood.jsx`

#### Purpose of Change
1. Replaced the text input for Image URL with a `<input type="file" accept="image/*" />`.
2. Implemented `handleImageUpload` using `FileReader` to read the file into `form.image`.
3. Added a live image thumbnail preview.

```jsx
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

    // Base64 File Encoding Handler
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
                {/* ... other inputs ... */}

                <div className="file-input-group">
                    <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                        Upload Food Image:
                    </label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                    />
                    {form.image && (
                        <div style={{ marginTop: "10px" }}>
                            <img
                                src={form.image}
                                alt="Preview"
                                style={{ maxWidth: "150px", maxHeight: "150px", borderRadius: "8px" }}
                            />
                        </div>
                    )}
                </div>

                {/* ... validUntil and submit ... */}
            </form>
        </div>
    );
}

export default AddFood;
```

---

### 4. `frontend/proj/src/pages/UpdateFood.jsx`

#### Purpose of Change
Provides the same file upload & preview functionality when updating an existing food item.

```jsx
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

// Inside JSX:
<div className="file-input-group">
    <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
        Upload Food Image:
    </label>
    <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
    />
    {form.image && (
        <div style={{ marginTop: "10px" }}>
            <img
                src={form.image}
                alt="Preview"
                style={{ maxWidth: "150px", maxHeight: "150px", borderRadius: "8px" }}
            />
        </div>
    )}
</div>
```

---

### 5. `frontend/proj/src/pages/SearchFood.jsx`

#### Purpose of Change
Renders the uploaded Base64 image directly inside each food card on the search/home page.

```jsx
{filteredFoods.map((item) => (
    <div className="card" key={item._id}>
        {item.image && <img src={item.image} alt={item.foodName} />}
        <h3>{item.foodName}</h3>
        <p>{item.foodType}</p>
        <p>{item.quantity}</p>
        <p>{item.city}</p>
        {/* ... buttons ... */}
    </div>
))}
```

---

### 6. `frontend/proj/src/pages/FoodDetails.jsx`

#### Purpose of Change
Renders the full uploaded image on the single food detail view page.

```jsx
return (
    <div className="container">
        <h2>{food.foodName}</h2>

        {food.image && <img className="detailimg" src={food.image} alt={food.foodName} />}

        <div className="detailsbox">
            <p><b>Description:</b> {food.description}</p>
            {/* ... other fields ... */}
        </div>
    </div>
);
```

---

## Benefits of this Approach

1. **No External Storage Service Required**: Works directly out of the box without needing AWS S3 buckets or Cloudinary API keys.
2. **Instant Local Previews**: Uses `FileReader` to show the image preview immediately when selected before uploading.
3. **Native Browser Decoding**: HTML `<img>` elements display Base64 Data URLs natively without extra libraries.
