"use client";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/contexts/cart-context";
export default function CartModal({ isOpen, onClose }) {
    const { items, updateQuantity, removeItem, clearCart, totalPrice } = useCart();
    if (!isOpen)
        return null;
    return (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[80vh] flex flex-col animate-fadeInUp">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Your Cart</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200">
            <X className="h-5 w-5"/>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (<div className="text-center py-8">
              <div className="text-gray-400 mb-4">
                <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5-6M20 13v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6"/>
                </svg>
              </div>
              <p className="text-gray-500 text-lg">Your cart is empty</p>
              <p className="text-gray-400 text-sm mt-2">Add some delicious items to get started!</p>
            </div>) : (<div className="space-y-4">
              {items.map((item) => (<div key={item.id} className="flex items-center space-x-4 bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors duration-200">
                  <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-16 h-16 object-cover rounded-lg"/>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{item.name}</h3>
                    <p className="text-yellow-500 font-bold">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200">
                      <Minus className="h-4 w-4"/>
                    </button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200">
                      <Plus className="h-4 w-4"/>
                    </button>
                    <button onClick={() => removeItem(item.id)} className="p-1 text-red-400 hover:text-red-600 transition-colors duration-200 ml-2">
                      <Trash2 className="h-4 w-4"/>
                    </button>
                  </div>
                </div>))}
            </div>)}
        </div>

        {items.length > 0 && (<div className="border-t border-gray-200 p-6 space-y-4">
            <div className="flex justify-between items-center text-xl font-bold">
              <span>Total:</span>
              <span className="text-yellow-500">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={clearCart} className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-all duration-200 hover:scale-105">
                Clear Cart
              </button>
              <button className="px-4 py-3 bg-yellow-500 text-white rounded-lg font-bold hover:bg-yellow-600 transition-all duration-200 hover:scale-105">
                Checkout
              </button>
            </div>
          </div>)}
      </div>
    </div>);
}
