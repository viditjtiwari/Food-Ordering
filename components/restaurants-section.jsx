"use client";
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useCart } from "@/contexts/cart-context";
const restaurantItems = [
    { id: "1", name: "Gourmet Burger", price: 15.99, image: "/gourmet-burger-fries.png" },
    { id: "2", name: "Margherita Pizza", price: 12.99, image: "/margherita-pizza-basil.png" },
    { id: "3", name: "Caesar Salad", price: 9.99, image: "/placeholder-f2h41.png" },
    { id: "4", name: "Pasta Carbonara", price: 13.99, image: "/creamy-pasta-carbonara.png" },
    { id: "5", name: "Fish & Chips", price: 16.99, image: "/placeholder-e6gwf.png" },
    { id: "6", name: "Chicken Wings", price: 11.99, image: "/spicy-chicken-wings.png" },
];
export default function RestaurantsSection() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);
    const { addItem } = useCart();
    const itemsPerSlide = 4;
    const totalSlides = Math.ceil(restaurantItems.length / itemsPerSlide);
    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
            }
        }, { threshold: 0.1 });
        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => observer.disconnect();
    }, []);
    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
    };
    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    };
    const handleAddToCart = (item) => {
        addItem({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
        });
    };
    return (<section ref={sectionRef} className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center mb-8 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-gray-900">Restaurants</h2>
          <button className="px-6 py-3 bg-gray-100 text-gray-600 rounded-lg font-bold hover:bg-yellow-500 hover:text-white transition-all duration-300 hover:scale-105">
            show all
          </button>
        </div>

        <div className="relative">
          {/* Slider Container */}
          <div className="overflow-hidden rounded-2xl">
            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (<div key={slideIndex} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {restaurantItems
                .slice(slideIndex * itemsPerSlide, (slideIndex + 1) * itemsPerSlide)
                .map((item, index) => (<div key={item.id} className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden ${isVisible ? "animate-fadeInUp" : "opacity-0"}`} style={{ animationDelay: `${index * 0.1}s` }}>
                          <div className="relative overflow-hidden">
                            <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"/>
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"/>
                            <button onClick={() => handleAddToCart(item)} className="absolute top-4 right-4 p-2 bg-yellow-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-yellow-600 hover:scale-110">
                              <Plus className="h-4 w-4"/>
                            </button>
                          </div>
                          <div className="p-4">
                            <h3 className="font-bold text-lg text-gray-900 mb-2">{item.name}</h3>
                            <p className="text-yellow-500 font-bold text-xl">${item.price}</p>
                          </div>
                        </div>))}
                  </div>
                </div>))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button onClick={prevSlide} disabled={currentSlide === 0} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 z-10">
            <ChevronLeft className="h-5 w-5 text-gray-600"/>
          </button>
          <button onClick={nextSlide} disabled={currentSlide === totalSlides - 1} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 z-10">
            <ChevronRight className="h-5 w-5 text-gray-600"/>
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center mt-6 space-x-2">
          {Array.from({ length: totalSlides }).map((_, index) => (<button key={index} onClick={() => setCurrentSlide(index)} className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === index ? "bg-yellow-500 scale-125" : "bg-gray-300 hover:bg-gray-400"}`}/>))}
        </div>
      </div>
    </section>);
}
