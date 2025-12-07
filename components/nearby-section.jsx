"use client";
import { useState, useEffect, useRef } from "react";
import { MapPin, Send } from "lucide-react";
export default function NearbySection() {
    const [address, setAddress] = useState("");
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);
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
    const handleSubmit = (e) => {
        e.preventDefault();
        if (address.trim()) {
            alert(`Searching restaurants near: ${address}`);
            setAddress("");
        }
    };
    return (<section ref={sectionRef} className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`space-y-8 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}>
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-serif font-light text-gray-900">Your nearest restaurants</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Each kitchen works with its own delivery area to deliver food to you as soon as possible
            </p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="flex items-center pl-4">
                <MapPin className="h-5 w-5 text-gray-400"/>
              </div>
              <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Enter delivery address" className="flex-1 px-4 py-4 text-gray-900 placeholder-gray-500 focus:outline-none"/>
              <button type="submit" className="px-6 py-4 bg-yellow-500 text-white font-bold hover:bg-yellow-600 transition-all duration-200 hover:scale-105 active:scale-95 group">
                <Send className="h-5 w-5 group-hover:animate-bounce-custom"/>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>);
}
