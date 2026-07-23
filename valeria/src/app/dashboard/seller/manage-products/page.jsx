import DeleteProduct from '@/component/Deletecloth';
import EditProduct from '@/component/Editecloth';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import React from 'react';

const Manageproductpage = async () => {

    // try {
    //     const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/product`)

    //     if (!res.ok) {
    //         throw new Error("Failed to fetch products");
    //     }
    //      const clothdata = await res.json()

    //     console.log(clothdata , "from managepage")
    // } catch (error) {
    //     console.error("Error fetching products:", error);
    // }

    // const { data: tokenData } = await authClient.token();
    const { token } = await auth.api.getToken({
        headers: await headers()
    })
    console.log(token)

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/seller/my/products`, {
        headers: {
            authorization: `Bearer ${token}`
        }
    })
    const clothdata = await res.json()
    console.log(clothdata, "from manageproduct")
    return (
        <div>
            <h1 className='text-center text-2xl text-[#386641] font-bold'>Manage products</h1>
            {clothdata?.map((cloth) => (
                <div
                    key={cloth._id}
                    className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 mt-5"
                >
                    <div className="flex flex-col md:flex-row gap-5">

                        {/* Product Image */}
                        <div className="w-full md:w-28 h-28 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                            <img
                                src={cloth.imageUrl}
                                alt={cloth.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Product Details */}
                        <div className="flex-1">

                            {/* Top Section */}
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3">

                                <div>
                                    <h2 className="text-xl font-bold text-gray-800">
                                        {cloth.title}
                                    </h2>

                                    {/* <p className="text-gray-500 mt-1">
                                        {cloth.brand}
                                    </p> */}

                                    <h3 className="text-xl font-bold text-green-600 mt-2">
                                        ৳ {cloth.price}
                                    </h3>
                                </div>

                                <span className="self-start bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-medium">
                                    {cloth.status}
                                </span>

                            </div>

                            {/* Bottom Section */}
                            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mt-2 gap-5">

                                {/* Product Info */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 flex-1">

                                    <div>
                                        <p className="text-sm text-gray-400">
                                            Category
                                        </p>
                                        <h4 className="font-medium">
                                            {cloth.category}
                                        </h4>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-400">
                                            Size
                                        </p>
                                        <h4 className="font-medium">
                                            {cloth.size}
                                        </h4>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-400">
                                            Color
                                        </p>
                                        <h4 className="font-medium">
                                            {cloth.color}
                                        </h4>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-400">
                                            Stock
                                        </p>
                                        <h4 className="font-medium">
                                            {cloth.stock}
                                        </h4>
                                    </div>

                                </div>

                                {/* Action Buttons */}
                                <div className="flex items-center gap-3">
                                    <EditProduct product={cloth} />
                                    <DeleteProduct product={cloth} />
                                </div>

                            </div>

                        </div>

                    </div>
                </div>
            ))}
        </div>
    );
};

export default Manageproductpage;