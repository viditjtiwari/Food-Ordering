"use client";
import { useState, useEffect } from "react";
import { User, ShoppingCart, Menu } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { useCart } from "@/contexts/cart-context";
import AuthModal from "./auth-modal";
import CartModal from "./cart-modal";
import UserDropdown from "./user-dropdown";
export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [showCartModal, setShowCartModal] = useState(false);
    const [showUserDropdown, setShowUserDropdown] = useState(false);
    const { user } = useAuth();
    const { totalItems } = useCart();
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    return (<>
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white shadow-md"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <div className="flex-shrink-0 animate-slideInLeft">
              <img src="/Logo.png" alt="Yellow Kitchens" className="h-8 md:h-6 w-auto transition-transform duration-300 hover:scale-105"/>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8 animate-slideInRight">
              {/* Login/User Button */}
              <button onClick={() => (user ? setShowUserDropdown(!showUserDropdown) : setShowAuthModal(true))} className="flex items-center space-x-2 text-gray-600 hover:text-yellow-500 transition-colors duration-200 relative">
                <User className="h-5 w-5"/>
                <span className="font-medium">{user ? user.username : "Log in"}</span>
              </button>

              {/* Cart Button */}
              <button onClick={() => setShowCartModal(true)} className="flex items-center space-x-2 text-gray-600 hover:text-yellow-500 transition-colors duration-200 relative group">
                <div className="relative">
                  <ShoppingCart className="h-5 w-5 group-hover:animate-bounce-custom"/>
                  {totalItems > 0 && (<span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse-custom">
                      {totalItems}
                    </span>)}
                </div>
                <span className="font-medium">{totalItems}</span>
              </button>

              {/* Three Dots Menu */}
              <div className="relative">
                <button onClick={() => setShowUserDropdown(!showUserDropdown)} className="p-2 rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow duration-200 hover:animate-pulse-custom">
                  <Menu className="h-5 w-5 text-gray-600"/>
                </button>
                {showUserDropdown && <UserDropdown onClose={() => setShowUserDropdown(false)}/>}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setShowUserDropdown(!showUserDropdown)} className="p-2 rounded-md text-gray-600 hover:text-yellow-500 transition-colors duration-200">
                <Menu className="h-6 w-6"/>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {showUserDropdown && (<div className="md:hidden bg-white border-t border-gray-200 animate-fadeInUp">
            <div className="px-4 py-3 space-y-3">
              <button onClick={() => {
                setShowUserDropdown(false);
                if (!user)
                    setShowAuthModal(true);
            }} className="flex items-center space-x-3 w-full text-left text-gray-600 hover:text-yellow-500 transition-colors duration-200">
                <User className="h-5 w-5"/>
                <span>{user ? user.username : "Log in"}</span>
              </button>
              <button onClick={() => {
                setShowUserDropdown(false);
                setShowCartModal(true);
            }} className="flex items-center space-x-3 w-full text-left text-gray-600 hover:text-yellow-500 transition-colors duration-200">
                <ShoppingCart className="h-5 w-5"/>
                <span>Cart ({totalItems})</span>
              </button>
            </div>
          </div>)}
      </header>

      {/* Modals */}
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)}/>
      <CartModal isOpen={showCartModal} onClose={() => setShowCartModal(false)}/>
    </>);
}
