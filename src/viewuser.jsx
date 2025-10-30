import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Viewuser() {
    const { id } = useParams();
    const userData = useSelector((state) => state.users);
    const user = userData.find((item) => String(item.id) === id);

    const [selectedImage, setSelectedImage] = useState(user?.images?.[0]);
    const [selectedColor, setSelectedColor] = useState("");
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedCombo, setSelectedCombo] = useState(null);

    if (!user) {
        return (
            <div className="text-center mt-10">
                <h2 className="text-xl font-bold">Product not found</h2>
                <Link to="/" className="text-blue-500 underline">
                    Back to list
                </Link>
            </div>
        );
    }

    const colors = [...new Set(user.combinations.map((c) => c.color))];

    const availableSizes = selectedColor
        ? [
            ...new Set(
                user.combinations
                    .filter((c) => c.color === selectedColor)
                    .map((c) => c.size)
            ),
        ]
        : [...new Set(user.combinations.map((c) => c.size))];

    // Handle selection
    const handleSelection = (color, size) => {
        const combo = user.combinations.find(
            (c) => c.color === color && c.size === size
        );
        setSelectedCombo(combo || null);
    };

    return (
        <div className="max-w-5xl mx-auto mt-10 p-6 bg-white rounded-lg shadow">
            <h2 className="text-3xl font-bold text-center mb-3">{user.name}</h2>

            <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1 flex gap-4">
                    {user.images && user.images.length > 1 && (
                        <div className="flex flex-col gap-2">
                            {user.images.map((img, index) => (
                                <img
                                    key={index}
                                    src={img}
                                    alt={`thumb-${index}`}
                                    onClick={() => setSelectedImage(img)}
                                    className={`w-20 h-20 object-cover rounded cursor-pointer border ${selectedImage === img
                                            ? "border-blue-500"
                                            : "border-gray-300"
                                        }`}
                                />
                            ))}
                        </div>
                    )}

                    
                    <div className="flex-1 flex justify-center items-start border border-gray-200 p-4 rounded-lg">
                        <img
                            src={
                                selectedImage || user.images?.[0] || user.image || "/placeholder.png"
                            }
                            alt={user.name}
                            className="w-96 h-96 object-cover rounded-lg shadow-sm"
                        />
                    </div>
                </div>

                
                <div className="flex-1">
                    <h4 className="text-xl font-semibold mb-4 border-b pb-2">
                        Product Details
                    </h4>

                    
                    <div className="mb-4">
                        <h5 className="font-semibold mb-2">Select Color:</h5>
                        <div className="flex flex-wrap gap-2">
                            {colors.map((color) => (
                                <button
                                    key={color}
                                    onClick={() => {
                                        setSelectedColor(color);
                                        setSelectedSize("");
                                        setSelectedCombo(null);
                                    }}
                                    className={`px-4 py-2 rounded border transition ${selectedColor === color
                                            ? "bg-blue-600 text-white border-blue-600"
                                            : "bg-white text-gray-800 border-gray-300 hover:bg-gray-100"
                                        }`}
                                >
                                    {color}
                                </button>
                            ))}
                        </div>
                    </div>

                    
                    <div className="mb-4">
                        <h5 className="font-semibold mb-2">Select Size:</h5>
                        <div className="flex flex-wrap gap-2">
                            {[
                                ...new Set(user.combinations.map((c) => c.size)),
                            ].map((size) => {
                                const isAvailable = availableSizes.includes(size);
                                return (
                                    <button
                                        key={size}
                                        disabled={!isAvailable}
                                        onClick={() => {
                                            setSelectedSize(size);
                                            handleSelection(selectedColor, size);
                                        }}
                                        className={`px-4 py-2 rounded border transition ${selectedSize === size
                                                ? "bg-green-600 text-white border-green-600"
                                                : "bg-white text-gray-800 border-gray-300 hover:bg-gray-100"
                                            } ${!isAvailable ? "opacity-40 cursor-not-allowed" : ""}`}
                                    >
                                        {size}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    
                    <div className="mb-4">
                        <h5 className="font-semibold mb-2">Price:</h5>
                        {selectedColor && selectedSize ? (
                            selectedCombo ? (
                                <p className="text-2xl font-bold text-blue-600">
                                    ₹ {selectedCombo.price}
                                </p>
                            ) : (
                                <p className="text-red-500">not available</p>
                            )
                        ) : (
                            <p className="text-gray-500">
                                Select color and size to see the price
                            </p>
                        )}
                    </div>

                    
                    {selectedCombo && (
                        <div className="mb-4">
                            <p
                                className={`font-medium ${selectedCombo.stock > 0 ? "text-green-600": "text-red-600"}`}
                            >
                                {selectedCombo.stock > 0
                                    ? `In Stock: ${selectedCombo.stock} pcs`
                                    : "Out of Stock"}
                            </p>
                        </div>
                    )}

                    
                    <Link
                        to="/"
                        className="inline-block bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded"
                    >
                        Back to List
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Viewuser;
