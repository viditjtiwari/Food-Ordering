"use client";
import { useState, useEffect } from "react";
import { Truck, Clock } from "lucide-react";
export default function HeroSection() {
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => {
        setIsVisible(true);
    }, []);
    return (<section className="pt-16 md:pt-20 bg-gradient-to-br from-yellow-50 to-orange-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className={`space-y-8 ${isVisible ? "animate-slideInLeft" : "opacity-0"}`}>
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 leading-tight">
                Your Food court <br />
                <span className="text-yellow-500 animate-pulse-custom">at home</span>
              </h1>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
                <div className="flex items-center space-x-3 mb-2">
                  <Truck className="h-6 w-6 text-yellow-500 group-hover:animate-bounce-custom"/>
                  <h3 className="text-xl font-bold text-gray-900">Delivery</h3>
                </div>
                <p className="text-gray-600">Order in</p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
                <div className="flex items-center space-x-3 mb-2">
                  <Clock className="h-6 w-6 text-yellow-500 group-hover:animate-bounce-custom"/>
                  <h3 className="text-xl font-bold text-gray-900">Takeout</h3>
                </div>
                <p className="text-gray-600">Grab and go</p>
              </div>
            </div>
          </div>

          {/* Images */}
          <div className={`relative ${isVisible ? "animate-slideInRight" : "opacity-0"}`}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="/restaurant-food-platter.png" alt="Food" className="w-full h-64 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-float"/>
                <img src="/fresh-salad-bowl.png" alt="Salad" className="w-full h-40 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105" style={{ animationDelay: "1s" }}/>
              </div>
              <div className="pt-8">
                <img src="/gourmet-burger-fries.png" alt="Burger" className="w-full h-80 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-float" style={{ animationDelay: "0.5s" }}/>
                <div className="mt-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <p className="text-sm text-gray-600 font-medium">Fresh salad, Il Pasifigio</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);
}
