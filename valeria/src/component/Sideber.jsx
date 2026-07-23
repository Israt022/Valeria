

import {
    FaBars,
    FaBell,
    FaEnvelope,
    FaCog,
    FaHome,
    FaSearch,
    FaUser
} from "react-icons/fa";
import {
    FaChartLine,
    FaTshirt,
    FaBoxes,
    FaShoppingBag,
    FaUsers,
    FaStar,
    FaClipboardList,
    FaTags,
} from "react-icons/fa";

import { BiMoney } from "react-icons/bi";

import { Button, Drawer } from "@heroui/react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Link from "next/link";
import { use } from "react";

const Sideber = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    const user = session?.user;
    console.log(user,"from sideber")
    const role = user?.role || "buyer";

    const dashboardItems = {
        seller: [
            {
                icon: FaChartLine,
                label: "Dashboard",
                link: "/dashboard/seller",
            },
            {
                icon: FaTshirt,
                label: "Add Product",
                link: "/dashboard/seller/add-product",
            },
            {
                icon: FaBoxes,
                label: "Manage Products",
                link: "/dashboard/seller/manage-products",
            },
            {
                icon: FaShoppingBag,
                label: "Manage Orders",
                link: "/dashboard/seller/manage-orders",
            },
        ],

        buyer: [
            {
                icon: FaChartLine,
                label: "Dashboard",
                link: "/dashboard/buyer",
            },
            {
                icon: FaShoppingBag,
                label: "My Orders",
                link: "/dashboard/buyer/my-orders",
            },
            {
                icon: FaStar,
                label: "Wishlist",
                link: "/dashboard/buyer/wishlist",
            },
            {
                icon: FaClipboardList,
                label: "My Reviews",
                link: "/dashboard/buyer/reviews",
            },
        ],

        admin: [
            {
                icon: FaChartLine,
                label: "Dashboard",
                link: "/dashboard/admin",
            },
            {
                icon: FaUsers,
                label: "Manage Users",
                link: "/dashboard/admin/users",
            },
            {
                icon: FaTags,
                label: "Manage Categories",
                link: "/dashboard/admin/categories",
            },
            {
                icon: FaBoxes,
                label: "Manage Products",
                link: "/dashboard/admin/products",
            },
            {
                icon: FaShoppingBag,
                label: "Manage Orders",
                link: "/dashboard/admin/orders",
            },
            {
                icon: BiMoney,
                label: "Payments",
                link: "/dashboard/admin/payments",
            },
        ],
    };
    const navItems = dashboardItems[role]
    // [
    //     { icon: FaHome, label: "Home" },
    //     { icon: FaSearch, label: "Search" },
    //     { icon: FaBell, label: "Notifications" },
    //     { icon: FaEnvelope, label: "Messages" },
    //     { icon: FaUser, label: "Profile" },
    //     { icon: FaCog, label: "Settings" },
    // ];

    const MenuItems = () => (
        <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
                <Link
                    key={item.label}
                    href={item.link}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm hover:bg-default"
                >
                    <item.icon className="size-5" />
                    {item.label}
                </Link>
            ))}
        </nav>
    );

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden md:block w-64 h-screen border-r p-4">
                <h2 className="font-bold text-xl mb-5">
                    Navigation
                </h2>

                <MenuItems />
            </aside>

            {/* Mobile Drawer */}
            <div className="md:hidden p-4">
                <Drawer>
                    <Button variant="flat">
                        <FaBars />
                        {/* Menu */}
                    </Button>

                    <Drawer.Backdrop>
                        <Drawer.Content placement="left">
                            <Drawer.Dialog>
                                <Drawer.CloseTrigger />

                                <Drawer.Header>
                                    <Drawer.Heading>
                                        Navigation
                                    </Drawer.Heading>
                                </Drawer.Header>

                                <Drawer.Body>
                                    <MenuItems />
                                </Drawer.Body>
                            </Drawer.Dialog>
                        </Drawer.Content>
                    </Drawer.Backdrop>
                </Drawer>
            </div>
        </>
    );
};

export default Sideber;