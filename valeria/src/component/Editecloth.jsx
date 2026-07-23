'use client';

import React from 'react';
import { CiEdit } from "react-icons/ci";
import { Modal, Surface } from "@heroui/react";
import {
    TextField,
    Label,
    Input,
    Button,
    TextArea
} from "@heroui/react";
import { toast } from 'react-toastify';

const EditProduct = ({ product }) => {

    const handleUpdate = async (e) => {
        e.preventDefault();

        const form = new FormData(e.target);

        const updatedData = {
            title: form.get("title") || product.title,
            brand: form.get("brand") || product.brand,
            category: form.get("category") || product.category,
            price: Number(form.get("price")) || product.price,
            stock: Number(form.get("stock")) || product.stock,
            color: form.get("color") || product.color,
            size: form.get("size") || product.size,
            description: form.get("description") || product.description,
        };

        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/seller/my/product/${product._id}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(updatedData),
            }
        );
        console.log(res)

        if (res.ok) {
            toast.success("Product Updated Successfully");
            window.location.reload();
        } else {
            toast.error("Update Failed");
        }
    };

    return (
        <Modal>
            <Button variant="light"  className="px-5 py-2 rounded-lg border border-green-800 ">
                <CiEdit className="text-2xl"/>
            </Button>

            <Modal.Backdrop>
                <Modal.Container placement="center">
                    <Modal.Dialog className="sm:max-w-2xl">

                        <Modal.CloseTrigger />

                        <Modal.Header>
                            <Modal.Heading>
                                Update Product
                            </Modal.Heading>
                        </Modal.Header>

                        <Modal.Body>

                            <Surface variant="default">

                                <form
                                    onSubmit={handleUpdate}
                                    className="grid grid-cols-1 md:grid-cols-2 gap-5 p-5"
                                >

                                    <TextField>
                                        <Label>Product Name</Label>
                                        <Input
                                            name="title"
                                            defaultValue={product?.title}
                                        />
                                    </TextField>

                                    <TextField>
                                        <Label>Brand</Label>
                                        <Input
                                            name="brand"
                                            defaultValue={product?.brand}
                                        />
                                    </TextField>

                                    <TextField>
                                        <Label>Category</Label>
                                        <Input
                                            name="category"
                                            defaultValue={product?.category}
                                        />
                                    </TextField>

                                    <TextField>
                                        <Label>Price</Label>
                                        <Input
                                            type="number"
                                            name="price"
                                            defaultValue={product?.price}
                                        />
                                    </TextField>

                                    <TextField>
                                        <Label>Stock</Label>
                                        <Input
                                            type="number"
                                            name="stock"
                                            defaultValue={product?.stock}
                                        />
                                    </TextField>

                                    <TextField>
                                        <Label>Color</Label>
                                        <Input
                                            name="color"
                                            defaultValue={product?.color}
                                        />
                                    </TextField>

                                    <TextField>
                                        <Label>Size</Label>
                                        <Input
                                            name="size"
                                            defaultValue={product?.size}
                                        />
                                    </TextField>

                                    <div className="md:col-span-2">
                                        <TextField>
                                            <Label>Description</Label>

                                            <TextArea
                                                name="description"
                                                defaultValue={product?.description}
                                            />
                                        </TextField>
                                    </div>

                                    <div className="md:col-span-2">
                                        <Button
                                            type="submit"
                                            className="w-full bg-indigo-600 text-white"
                                        >
                                            Update Product
                                        </Button>
                                    </div>

                                </form>

                            </Surface>

                        </Modal.Body>

                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
};

export default EditProduct;