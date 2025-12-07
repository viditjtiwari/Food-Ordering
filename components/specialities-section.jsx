"use client";
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
const specialities = [
    { name: "Bagel", icon: "/bagel-icon.png" },
    { name: "Burger", icon: "/burger-icon.png" },
    { name: "Chicken", icon: "/chicken-icon.png" },
    { name: "Fish", icon: "/fish-icon.png" },
    { name: "Fish'Chips", icon: "/fish-and-chips-icon.png" },
    { name: "Salads", icon: "/salad-icon.png" },
    { name: "Pizza", icon: "/pizza-icon.png" },
    { name: "Pasta", icon: "/pasta-icon.png" },
];
export default function SpecialitiesSection() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);
    const itemsPerSlide = 4;
    const totalSlides = Math.ceil(specialities.length / itemsPerSlide);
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
    return (<section ref={sectionRef} className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center mb-8 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-gray-900">Specialities</h2>
          <button className="px-6 py-3 bg-gray-100 text-gray-600 rounded-lg font-bold hover:bg-yellow-500 hover:text-white transition-all duration-300 hover:scale-105">
            show all
          </button>
        </div>

        <div className="relative">
          {/* Slider Container */}
          <div className="overflow-hidden">
            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (<div key={slideIndex} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                    {specialities
                .slice(slideIndex * itemsPerSlide, (slideIndex + 1) * itemsPerSlide)
                .map((item, index) => (<div key={item.name} className={`group text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer ${isVisible ? "animate-fadeInUp" : "opacity-0"}`} style={{ animationDelay: `${index * 0.1}s` }}>
                          <div className="mb-4 flex justify-center">
                            <img src={item.icon || "/placeholder.svg"} alt={item.name} className="w-16 h-16 group-hover:scale-110 transition-transform duration-300 group-hover:animate-bounce-custom"/>
                          </div>
                          <h3 className="font-medium text-gray-900 group-hover:text-yellow-500 transition-colors duration-300">
                            {item.name}
                          </h3>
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
      </div>
    </section>);
}
