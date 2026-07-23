"use client";

import React, { useState } from "react";
import {
    TextField,
    Label,
    Input,
    FieldError,
    Select,
    ListBox,
    Button,
    TextArea,
} from "@heroui/react";
import { authClient } from "@/lib/auth-client";

const Addproductpage = () => {
    const { data: session } = authClient.useSession();

    const user = session?.user;

    const [imageUrl, setImageUrl] = useState("");
    const [uploading, setUploading] = useState(false);

    const handleImageUpload = async (e) => {
        const image = e.target.files[0];

        if (!image) return;

        setUploading(true);

        const formData = new FormData();
        formData.append("image", image);

        try {
            const res = await fetch(
                `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
                {
                    method: "POST",
                    body: formData,
                }
            );

            const data = await res.json();

            if (data.success) {
                setImageUrl(data.data.display_url);
            }
        } catch (error) {
            console.log(error);
            alert("Image upload failed");
        } finally {
            setUploading(false);
        }
    };

    const OnSubmitt = async (e) => {
        e.preventDefault();



        if (!imageUrl) {
            return alert("Please upload a product image first");
        }

        const formData = new FormData(e.currentTarget);

        const clothData = Object.fromEntries(formData.entries());
        const newclothdata = {
            ...clothData,
            imageUrl,
            userId: user?.id,
            sellerName: user?.name,
            sellerEmail: user?.email,
            // status: "Pending Approval",
            // createdAt: new Date(),
        };
        console.log(newclothdata)

        // Add product api call
        const { data: tokenData } = await authClient.token();
        console.log(tokenData, "from addproduct")
        console.log(process.env.NEXT_PUBLIC_API_URL,"Frontend");
        try {

            const res = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/seller/product`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        authorization: `Bearer ${tokenData?.token}`
                    },
                    body: JSON.stringify(newclothdata),
                }
            );

            const data = await res.json();

            console.log(data);

            if (res.ok) {
                alert("Product Added Successfully");
                e.target.reset();
                setImageUrl("");
            }
        } catch (error) {
            console.log(error);
            alert("Something went wrong");
        }
    };


    return (
        <div>
            <div className="w-full min-h-screen  p-3 sm:p-5 lg:p-8">
                <form
                    onSubmit={OnSubmitt}
                    className="
        w-full
        max-w-7xl
        mx-auto
        bg-white
        rounded-2xl
        shadow-lg
        border
        p-4
        sm:p-6
        lg:p-8
        space-y-8
    "
                >
                    {/* Heading */}
                    <div className="text-center">
                        <h1 className="text-2xl sm:text-3xl font-semibold text-[#344e41]">
                            Add New Product
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Add a new clothing product to your store.
                        </p>
                    </div>

                    {/* Form */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                        {/* Product Name */}
                        <div className="md:col-span-2 xl:col-span-3">
                            <TextField name="title" isRequired>
                                <Label>Product Name</Label>

                                <Input
                                    placeholder="Oversized T-Shirt"
                                    className="rounded-xl"
                                />

                                <FieldError />
                            </TextField>
                        </div>

                        {/* Brand */}
                        <TextField name="brand" isRequired>
                            <Label>Brand</Label>

                            <Input
                                placeholder="Nike"
                                className="rounded-xl"
                            />

                            <FieldError />
                        </TextField>

                        {/* Category */}
                        <Select
                            name="category"
                            isRequired
                            placeholder="Select Category"
                        >
                            <Label>Category</Label>

                            <Select.Trigger className="rounded-xl">
                                <Select.Value />
                                <Select.Indicator />
                            </Select.Trigger>

                            <Select.Popover>
                                <ListBox>

                                    <ListBox.Item id="T-Shirt">
                                        T-Shirt
                                    </ListBox.Item>

                                    <ListBox.Item id="Shirt">
                                        Shirt
                                    </ListBox.Item>

                                    <ListBox.Item id="Pants">
                                        Pants
                                    </ListBox.Item>

                                    <ListBox.Item id="Jeans">
                                        Jeans
                                    </ListBox.Item>

                                    <ListBox.Item id="Hoodie">
                                        Hoodie
                                    </ListBox.Item>

                                    <ListBox.Item id="Jacket">
                                        Jacket
                                    </ListBox.Item>

                                </ListBox>
                            </Select.Popover>
                        </Select>

                        {/* Gender */}
                        <Select
                            name="gender"
                            isRequired
                            placeholder="Select Gender"
                        >
                            <Label>Gender</Label>

                            <Select.Trigger className="rounded-xl">
                                <Select.Value />
                                <Select.Indicator />
                            </Select.Trigger>

                            <Select.Popover>
                                <ListBox>

                                    <ListBox.Item id="Men">
                                        Men
                                    </ListBox.Item>

                                    <ListBox.Item id="Women">
                                        Women
                                    </ListBox.Item>

                                    <ListBox.Item id="Unisex">
                                        Unisex
                                    </ListBox.Item>

                                </ListBox>
                            </Select.Popover>
                        </Select>

                        {/* Price */}
                        <TextField
                            name="price"
                            type="number"
                            isRequired
                        >
                            <Label>Price (৳)</Label>

                            <Input
                                type="number"
                                placeholder="1200"
                                className="rounded-xl"
                            />

                            <FieldError />
                        </TextField>

                        {/* Discount */}
                        <TextField
                            name="discount"
                            type="number"
                        >
                            <Label>Discount (%)</Label>

                            <Input
                                type="number"
                                placeholder="15"
                                className="rounded-xl"
                            />

                            <FieldError />
                        </TextField>

                        {/* Stock */}
                        <TextField
                            name="stock"
                            type="number"
                            isRequired
                        >
                            <Label>Stock Quantity</Label>

                            <Input
                                type="number"
                                placeholder="50"
                                className="rounded-xl"
                            />

                            <FieldError />
                        </TextField>

                        {/* Size */}
                        <TextField name="size">
                            <Label>Available Sizes</Label>

                            <Input
                                placeholder="S, M, L, XL"
                                className="rounded-xl"
                            />

                            <FieldError />
                        </TextField>

                        {/* Color */}
                        <TextField name="color">
                            <Label>Available Colors</Label>

                            <Input
                                placeholder="Black, White, Blue"
                                className="rounded-xl"
                            />

                            <FieldError />
                        </TextField>

                        {/* Material */}
                        <TextField name="material">
                            <Label>Material</Label>

                            <Input
                                placeholder="100% Cotton"
                                className="rounded-xl"
                            />

                            <FieldError />
                        </TextField>

                        {/* Product Image */}
                        <div className="md:col-span-2 xl:col-span-3">
                            <label className="block mb-2 text-sm font-medium">
                                Product Image
                            </label>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                required
                                className="file-input file-input-bordered w-full"
                            />

                            {uploading && (
                                <p className="mt-2 text-blue-500">
                                    Uploading image...
                                </p>
                            )}

                            {imageUrl && (
                                <div className="mt-4">
                                    <img
                                        src={imageUrl}
                                        alt="Product"
                                        className="w-40 h-40 rounded-xl object-cover border shadow"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Description */}
                        <div className="md:col-span-2 xl:col-span-3">
                            <TextField
                                name="description"
                                isRequired
                            >
                                <Label>Product Description</Label>

                                <TextArea
                                    placeholder="Write product details..."
                                    className="rounded-xl"
                                />

                                <FieldError />
                            </TextField>
                        </div>

                    </div>

                    {/* Button */}
                    <Button
                        variant="light"
                        type="submit"
                        isDisabled={uploading}
                        className="
            w-full
            h-12
            rounded-xl
            border-1 border-green-800
            hover:bg-[#a3b18a]
            text-[#3a5a40]
            font-semibold
            text-xl
        "
                    >
                        {uploading ? "Uploading Image..." : "Add Product"}
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default Addproductpage;