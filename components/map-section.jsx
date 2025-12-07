"use client";
import { useState, useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
export default function MapSection() {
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
    const mapPins = [
        { id: 1, top: "20%", left: "15%", delay: "0s" },
        { id: 2, top: "35%", left: "25%", delay: "0.2s" },
        { id: 3, top: "15%", left: "40%", delay: "0.4s" },
        { id: 4, top: "45%", left: "35%", delay: "0.6s" },
        { id: 5, top: "60%", left: "45%", delay: "0.8s" },
        { id: 6, top: "65%", left: "60%", delay: "1s" },
        { id: 7, top: "40%", left: "70%", delay: "1.2s" },
        { id: 8, top: "25%", left: "80%", delay: "1.4s" },
    ];
    return (<section ref={sectionRef} className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`relative ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}>
          {/* Background Map */}
          <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
            <img src="/detailed-city-map.png" alt="Delivery Map" className="w-full h-96 md:h-[500px] object-cover"/>

            {/* Delivery Route Overlay */}
            <div className="absolute inset-0">
              <img src="/delivery-route-map.png" alt="Delivery Routes" className="w-full h-full object-cover opacity-60"/>
            </div>

            {/* Animated Map Pins */}
            {mapPins.map((pin) => (<div key={pin.id} className={`absolute transform -translate-x-1/2 -translate-y-1/2 ${isVisible ? "animate-bounce-custom" : "opacity-0"}`} style={{
                top: pin.top,
                left: pin.left,
                animationDelay: pin.delay,
            }}>
                <div className="relative">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg hover:scale-125 transition-transform duration-300 cursor-pointer group">
                    <MapPin className="h-4 w-4 text-white group-hover:animate-pulse-custom"/>
                  </div>
                  {/* Pulse Effect */}
                  <div className="absolute inset-0 w-8 h-8 bg-yellow-500 rounded-full animate-ping opacity-20"></div>
                </div>
              </div>))}

            {/* Floating Info Cards */}
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg animate-float">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse-custom"></div>
                <span className="text-sm font-medium text-gray-700">8 Active Deliveries</span>
              </div>
            </div>

            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg animate-float" style={{ animationDelay: "1s" }}>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse-custom"></div>
                <span className="text-sm font-medium text-gray-700">Avg. 25 min delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);
}
