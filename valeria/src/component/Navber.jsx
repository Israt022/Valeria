"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
    FaBars,
    FaTimes,
    FaShoppingBag,
    FaUserCircle,
    FaChevronDown,
} from "react-icons/fa";
import { authClient } from "@/lib/auth-client";

const Navber = () => {

    const {
        data: session,
        isPending,
        error,
        refetch
    } = authClient.useSession();

    const user = session?.user;
    console.log(user, 'from session')

    const handlelogout = async () => {
        await authClient.signOut();
    };
    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 bg-[#637338] shadow-md border-b">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <FaShoppingBag className="text-3xl text-white" />
                    <h1 className="text-2xl font-bold">
                        Vale<span className="text-white">ria</span>
                    </h1>
                </Link>

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center text-white gap-8 font-medium">
                    <li>
                        <Link href="/" className="hover:text-pink-500 duration-300">
                            Home
                        </Link>
                    </li>

                    <li>
                        <Link href="/shop" className="hover:text-pink-500 duration-300">
                            Shop
                        </Link>
                    </li>

                    <li>
                        <Link href="/collection" className="hover:text-pink-500 duration-300">
                            Collection
                        </Link>
                    </li>

                    <li>
                        <Link href="/about" className="hover:text-pink-500 duration-300">
                            About
                        </Link>
                    </li>

                    <li>
                        <Link href="/contact" className="hover:text-pink-500 duration-300">
                            Contact
                        </Link>
                    </li>
                </ul>

                {/* Right Side */}
                <div className="flex items-center gap-4">

                    {
                        user ?

                            (<>
                                {/* Profile */}
                                <div className="relative hidden md:block">
                                    {/* <h1>{user.name}</h1> */}
                                    <button
                                        onClick={() => setProfileOpen(!profileOpen)}
                                        className="flex items-center gap-2"
                                    >
                                        <img
                                            src={user.image}
                                            alt={user.name}
                                            className="w-10 h-10 rounded-full object-cover border-2 border-white"
                                        />
                                        <FaChevronDown className="text-sm" />
                                    </button>

                                    {profileOpen && (
                                        <div className="absolute right-0 mt-3 w-48 bg-white rounded-lg shadow-lg border py-2">
                                            <Link
                                                href={`/dashboard/${user?.role}`}
                                                className="block px-4 py-2 hover:bg-pink-100"
                                            >
                                                Dashboard
                                            </Link>

                                            <Link
                                                href="/settings"
                                                className="block px-4 py-2 hover:bg-pink-100"
                                            >
                                                Settings
                                            </Link>

                                            <button onClick={handlelogout} className="w-full text-left px-4 py-2 hover:bg-red-100 text-red-500">
                                                Logout
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </>) :

                            (<>
                                <Link href={'/sign-in'}>
                                    <button className="hidden md:block px-5 py-2 rounded-lg bg-pink-500 text-white hover:bg-pink-600 duration-300">
                                        Login
                                    </button>
                                </Link>
                            </>)
                    }




                    {/* Mobile Button */}
                    <button
                        className="md:hidden text-2xl"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-white border-t shadow-lg">
                    <ul className="flex flex-col p-5 gap-5 font-medium">
                        <Link href="/">Home</Link>
                        <Link href="/shop">Shop</Link>
                        <Link href="/collection">Collection</Link>
                        <Link href="/about">About</Link>
                        <Link href="/contact">Contact</Link>

                        <hr />

                        <Link href="/dashboard">Dashboard</Link>
                        <Link href="/settings">Settings</Link>

                        <button className="text-left text-red-500">
                            Logout
                        </button>

                        <Link href='/sign-in'>
                            <button className="bg-pink-500 text-white py-2 rounded-lg">
                                Login
                            </button>
                        </Link>
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Navber;