import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { adduser, Updateuser } from "../store/userReducer";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

function Create() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const users = useSelector((state) => state.users);

    const [data, setData] = useState({
        id: users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1,
        name: "",
        description: "",
        image: "",
    });

    const [colorInput, setColorInput] = useState("");
    const [sizeInput, setSizeInput] = useState("");
    const [colors, setColors] = useState([]);
    const [combinations, setCombinations] = useState([]);

    
    useEffect(() => {
        if (id) {
            const existingUser = users.find((user) => String(user.id) === String(id));
            if (existingUser) {
                setData(existingUser);

                
                if (Array.isArray(existingUser.combinations)) {
                    setCombinations(existingUser.combinations);

                    
                    const uniqueColors = [];
                    existingUser.combinations.forEach((combo) => {
                        let colorObj = uniqueColors.find((c) => c.name === combo.color);
                        if (!colorObj) {
                            colorObj = { name: combo.color, sizes: [] };
                            uniqueColors.push(colorObj);
                        }
                        if (!colorObj.sizes.includes(combo.size)) {
                            colorObj.sizes.push(combo.size);
                        }
                    });
                    setColors(uniqueColors);
                }
            }
        }
    }, [id, users]);


    const convertToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
        });
    };

    
    const addColor = () => {
        const trimmed = colorInput.trim();
        if (!trimmed) return;
        if (colors.some((c) => c.name === trimmed)) return alert("Color already exists!");

        setColors([...colors, { name: trimmed, sizes: [] }]);
        setColorInput("");
    };

    
    const addSize = () => {
        const trimmed = sizeInput.trim();
        if (!trimmed) return;

        if (colors.length === 0) {
            alert("Add a color first!");
            return;
        }

        const lastColor = colors[colors.length - 1];
        if (lastColor.sizes.includes(trimmed))
            return alert("Size already exists for this color!");

        const updatedColors = colors.map((c, i) =>
            i === colors.length - 1
                ? { ...c, sizes: [...c.sizes, trimmed] }
                : c
        );
        setColors(updatedColors);

        setCombinations([
            ...combinations,
            { color: lastColor.name, size: trimmed, price: "", stock: "" },
        ]);

        setSizeInput("");
    };

    
    const removeColor = (colorName) => {
        setColors(colors.filter((c) => c.name !== colorName));
    };
    const removeSize = (colorName, size) => {
        const updatedColors = colors.map((c) =>
            c.name === colorName
                ? { ...c, sizes: c.sizes.filter((s) => s !== size) }
                : c
        );
        setColors(updatedColors);
    };

    
    const removeCombination = (color, size) => {
        setCombinations(
            combinations.filter(
                (combo) => !(combo.color === color && combo.size === size)
            )
        );
    };

    
    const updateCombination = (index, field, value) => {
        setCombinations(prev =>
            prev.map((combo, i) =>
                i === index ? { ...combo, [field]: value } : combo
            )
        );
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        const finalData = {
            ...data,
            combinations,
        };
        if (id) {
            dispatch(Updateuser(finalData));
        } else {
            dispatch(adduser({ ...finalData, id: Number(data.id) }));
        }
        navigate("/");
    };

    return (
        <div className="border border-black bg-light mt-5 p-5 mx-auto w-75 rounded">
            <h2 className="text-center mb-4">
                {id ? "Update Product Details" : "Add Product Details"}
            </h2>

            <form className="row g-4" onSubmit={handleSubmit}>
                
                <div className="col-md-6">
                    <label className="form-label">Product ID</label>
                    <input
                        type="number"
                        className="form-control"
                        value={data.id}
                        disabled={!!id}
                        onChange={(e) => setData({ ...data, id: Number(e.target.value) })}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Product Name</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.name}
                        onChange={(e) => setData({ ...data, name: e.target.value })}
                        required
                    />
                </div>

                <div className="col-12">
                    <label className="form-label">Product Description</label>
                    <textarea
                        className="form-control"
                        rows="2"
                        value={data.description}
                        onChange={(e) => setData({ ...data, description: e.target.value })}
                        required
                    />
                </div>

                <div className="col-12">
                    <label className="form-label">Image Upload</label>
                    <input
                        type="file"
                        className="form-control"
                        onChange={async (e) => {
                            const file = e.target.files[0];
                            if (file) {
                                const base64 = await convertToBase64(file);
                                setData({ ...data, image: base64 });
                            }
                        }}
                    />
                    {data.image && (
                        <img
                            src={data.image}
                            alt="preview"
                            className="mt-3 rounded shadow-sm"
                            style={{ width: "130px", height: "130px", objectFit: "cover" }}
                        />
                    )}
                </div>

                
                <div className="col-md-6">
                    <label className="form-label">Colour</label>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Colour"
                            value={colorInput}
                            onChange={(e) => setColorInput(e.target.value)}
                        />
                        <button type="button" className="btn btn-primary" onClick={addColor}>
                            Add
                        </button>
                    </div>

                    <ul className="list-group mt-3">
                        {colors.map((color, i) => (
                            <li key={i} className="list-group-item d-flex flex-column align-items-start">
                                <div className="d-flex justify-content-between w-100">
                                    <strong>{color.name}</strong>
                                    <button
                                        type="button"
                                        className="btn btn-sm btn-danger"
                                        onClick={() => removeColor(color.name)}
                                    >
                                        ✕
                                    </button>
                                </div>
                                {color.sizes.length > 0 && (
                                    <div className="mt-2 w-100">
                                        {color.sizes.map((s, j) => (
                                            <span
                                                key={j}
                                                className="badge bg-secondary me-2 p-2 d-inline-flex align-items-center"
                                            >
                                                {s}
                                                <button
                                                    type="button"
                                                    className="btn-close btn-close-white btn-sm ms-2"
                                                    onClick={() => removeSize(color.name, s)}
                                                ></button>
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="col-md-6">
                    <label className="form-label">Size</label>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Size"
                            value={sizeInput}
                            onChange={(e) => setSizeInput(e.target.value)}
                        />
                        <button type="button" className="btn btn-primary" onClick={addSize}>
                            Add
                        </button>
                    </div>
                    <small className="text-muted">(Adds size to latest color only)</small>
                </div>

                
                <div className="col-12 mt-4">
                    <h5>Colour & Size Combinations</h5>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Colour</TableHead>
                                <TableHead>Size</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Stock</TableHead>
                                <TableHead>Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {combinations.map((combo, i) => (
                                <TableRow key={i}>
                                    <TableCell>{combo.color}</TableCell>
                                    <TableCell>{combo.size}</TableCell>
                                    <TableCell>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={combo.price}
                                            onChange={(e) =>
                                                updateCombination(i, "price", e.target.value)
                                            }
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={combo.stock}
                                            onChange={(e) =>
                                                updateCombination(i, "stock", e.target.value)
                                            }
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-danger"
                                            onClick={() =>
                                                removeCombination(combo.color, combo.size)
                                            }
                                        >
                                            ✕
                                        </button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                
                <div className="col-12 text-center">
                    <button type="submit" className="btn btn-primary me-2">
                        {id ? "Update Product" : "Add Product"}
                    </button>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => navigate("/")}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Create;
