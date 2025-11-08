import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { items } = useCart();
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <nav className="bg-blue-600 p-4 text-white flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold">MastermindSite</Link>
            <div className="flex items-center space-x-4">
                <Link to="/cart" className="relative">
                    سبد خرید
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                        {itemCount}
                    </span>
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;