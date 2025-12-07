"use client";
import { useState, useEffect, useRef } from "react";
import { Clock, DollarSign, Leaf } from "lucide-react";
const features = [
    {
        icon: Clock,
        title: "delivery in all paris",
        subtitle: "in less than 30 minutes",
        color: "text-blue-500",
    },
    {
        icon: DollarSign,
        title: "Free delivery",
        subtitle: "from 29 euros",
        color: "text-green-500",
    },
    {
        icon: Leaf,
        title: "Only fresh",
        subtitle: "and French products",
        color: "text-yellow-500",
    },
];
export default function FeaturesSection() {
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
    return (<section ref={sectionRef} className="py-16 bg-yellow-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (<div key={index} className={`flex items-center space-x-4 text-white transition-all duration-700 ${isVisible ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-8"}`} style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="flex-shrink-0 p-3 bg-white/20 rounded-full backdrop-blur-sm hover:bg-white/30 transition-colors duration-300 group">
                  <Icon className="h-8 w-8 text-white group-hover:animate-bounce-custom"/>
                </div>
                <div>
                  <h3 className="font-bold text-lg capitalize">{feature.title}</h3>
                  <p className="text-yellow-100 capitalize">{feature.subtitle}</p>
                </div>
              </div>);
        })}
        </div>
      </div>
    </section>);
}
