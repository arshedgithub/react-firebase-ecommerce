import { Link } from "react-router-dom";
import { ShoppingCart, User, LogOut } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
    const { isAuthenticated, user, userData, signOut } = useAuth();
    const itemCount = 3;

    const handleSignOut = async () => {
        try {
            await signOut();
        } catch (error) {
            console.error('Failed to sign out:', error);
        }
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
                {/* Logo */}
                <Link to="/" className="text-xl font-bold text-gray-800">ShopEase</Link>

                {/* Links */}
                <div className="flex space-x-6 text-gray-700 font-medium">
                    <Link to="/" className="hover:text-blue-600">Home</Link>
                    <Link to="/products" className="hover:text-blue-600">Products</Link>
                    {!isAuthenticated ? (
                        <>
                            <Link to="/login" className="hover:text-blue-600">Login</Link>
                            <Link to="/signup" className="hover:text-blue-600">Sign Up</Link>
                        </>
                    ) : (
                        <>
                            <Link to="/profile" className="hover:text-blue-600">Profile</Link>
                            {userData?.role === 'admin' && (
                                <Link to="/admin" className="hover:text-blue-600">Admin</Link>
                            )}
                        </>
                    )}
                </div>

                {/* Right side - Cart and User */}
                <div className="flex items-center space-x-4">
                    {/* Cart */}
                    <Link to="/cart" className="relative">
                        <ShoppingCart className="w-6 h-6 text-gray-800" />
                        {itemCount > 0 && isAuthenticated && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full min-w-[20px] text-center">
                                {itemCount}
                            </span>
                        )}
                    </Link>

                    {/* User Menu */}
                    {isAuthenticated ? (
                        <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-600">
                                Welcome, {user?.displayName || user?.email}
                            </span>
                            <button
                                onClick={handleSignOut}
                                className="flex items-center space-x-1 text-gray-600 hover:text-red-600 transition-colors"
                                title="Sign Out"
                            >
                                <LogOut className="w-4 h-4" />
                                <span className="text-sm">Sign Out</span>
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="flex items-center space-x-1 text-gray-600 hover:text-blue-600">
                            <User className="w-4 h-4" />
                            <span className="text-sm">Sign In</span>
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
