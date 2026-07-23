'use client';

import React from 'react';
import { toast } from 'react-toastify';
import { MdDelete } from "react-icons/md";

const DeleteProduct = ({ product }) => {

    const deleteProduct = async () => {
        try {
            const res = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/seller/my/product/${product._id}`,
                {
                    method: 'DELETE',
                }
            );

            const data = await res.json();

            if (res.ok) {
                toast.success("Product deleted successfully");

                
                window.location.reload();

                
                // router.refresh();
            } else {
                toast.error(data?.message || "Failed to delete product");
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        }
    };

    return (
        <div className="flex gap-2">
            <button
                onClick={deleteProduct}
                className="px-3 py-1 text-xs rounded-lg border border-green-800 text-black hover:bg-red-600 transition"
            >
                <MdDelete className="text-2xl text-red-600"/>
            </button>
        </div>
    );
};

export default DeleteProduct;