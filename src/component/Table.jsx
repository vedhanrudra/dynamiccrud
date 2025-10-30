import React, { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Deleteuser} from "../store/userReducer";
import { FaEye} from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function Tableuser() {
    const userData = useSelector((state) => state.users);
    const dispatch = useDispatch();
    const [filterText, setFilterText] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [sortOrder, setSortOrder] = useState("asc");
    const recordsPerPage = 5;

    
    const filteredUsers = (userData || []).filter((user) =>
        (user?.name || "").toLowerCase().includes(filterText.toLowerCase())
    );

    const sortedUsers = [...filteredUsers].sort((a, b) =>
        sortOrder === "asc" ? a.id - b.id : b.id - a.id
    );

    
    const lastIndex = currentPage * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;
    const currentRecords = sortedUsers.slice(firstIndex, lastIndex);
    const totalPages = Math.ceil(sortedUsers.length / recordsPerPage);

    const goToPage = (page) => {
        if (page >= 1 && page <= totalPages) setCurrentPage(page);
    };

    
    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            dispatch(Deleteuser({ id }));
        }
    };


    const handleSort = () => {
        setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    };

    return (
        <>
                <h2 className="text-5xl font-bold mb-4 text-center mt-10">Product List</h2>
            <div className="flex items-center gap-2 mt-6 mb-4 ml-250">
                <input
                    type="search"
                    placeholder="Search Here"
                    className="border border-gray-400 py-2 px-4 rounded me-2"
                    value={filterText}
                    onChange={(e) => {
                        setFilterText(e.target.value);
                        setCurrentPage(1);
                    }}
                />
                <Link
                    to="/create"
                    className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
                >
                    Add Product
                </Link>
            </div>

            <Table className="ml-15">
                <TableCaption className="text-center">
                    A list of your products.
                </TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead
                            className="cursor-pointer select-none"
                            onClick={handleSort}
                        >
                            ID{" "}
                            <span className="text-gray-500 text-sm">
                                {sortOrder === "asc" ? "▲" : "▼"}
                            </span>
                        </TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Image</TableHead>
                        <TableHead className="text-center">Product Info</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {currentRecords.length > 0 ? (
                        currentRecords.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell>{user.id}</TableCell>
                                <TableCell>{user.name}</TableCell>
                                <TableCell>{user.description}</TableCell>
                                <TableCell>
                                    <img
                                        src={user.image || "/placeholder.png"}
                                        alt={user.name}
                                        className="w-20 h-20 object-cover rounded"
                                    />
                                </TableCell>

                                
                                <TableCell>
                                    {user.combinations && user.combinations.length > 0 ? (
                                        <Table className="">
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Colour</TableHead>
                                                    <TableHead>Size</TableHead>
                                                    <TableHead>Price</TableHead>
                                                    <TableHead>Qty</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {user.combinations.map((combo, index) => (
                                                    <TableRow key={index}>
                                                        <TableCell>{combo.color}</TableCell>
                                                        <TableCell>{combo.size}</TableCell>
                                                        <TableCell>{combo.price} rs</TableCell>
                                                        <TableCell>{combo.stock}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    ) : (
                                        <span className="text-gray-400">No combinations</span>
                                    )}
                                </TableCell>

                                
                                <TableCell>
                                    <Link
                                        to={`/edit/${user.id}`}
                                        className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-1 px-3 rounded me-2 inline-flex items-center gap-1"
                                    >
                                        <FiEdit /> Edit
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(user.id)}
                                        className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded me-2 inline-flex items-center gap-1"
                                    >
                                        <MdDelete /> Delete
                                    </button>

                                    <Link
                                        to={`/viewuser/${user.id}`}
                                        className="bg-green-500 hover:bg-green-600 text-white font-bold py-1 px-3 rounded me-2 inline-flex items-center gap-1"
                                    >
                                        <FaEye /> View
                                    </Link>
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={8} className="text-center">
                                No products found.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>

            
            {sortedUsers.length > 0 && (
                <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
                    <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                        <p className="text-sm text-gray-700">
                            Showing <span className="font-medium">{firstIndex + 1}</span> to{" "}
                            <span className="font-medium">
                                {Math.min(lastIndex, sortedUsers.length)}
                            </span>{" "}
                            of <span className="font-medium">{sortedUsers.length}</span>{" "}
                            results
                        </p>
                        <nav
                            aria-label="Pagination"
                            className="isolate inline-flex -space-x-px rounded-md shadow-xs"
                        >
                            <button
                                onClick={() => goToPage(currentPage - 1)}
                                disabled={currentPage === 1}
                                className={`relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ${currentPage === 1
                                        ? "opacity-50 cursor-not-allowed"
                                        : "hover:bg-gray-50"
                                    }`}
                            >
                                <ChevronLeftIcon aria-hidden="true" className="size-5" />
                            </button>

                            {Array.from({ length: totalPages }, (_, i) => (
                                <button
                                    key={i + 1}
                                    onClick={() => goToPage(i + 1)}
                                    className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${currentPage === i + 1
                                            ? "bg-indigo-600 text-white"
                                            : "text-gray-900 hover:bg-gray-50"
                                        }`}
                                >
                                    {i + 1}
                                </button>
                            ))}

                            <button
                                onClick={() => goToPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className={`relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ${currentPage === totalPages
                                        ? "opacity-50 cursor-not-allowed"
                                        : "hover:bg-gray-50"
                                    }`}
                            >
                                <ChevronRightIcon aria-hidden="true" className="size-5" />
                            </button>
                        </nav>
                    </div>
                </div>
            )}
        </>
    );
}

export default Tableuser;
