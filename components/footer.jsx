"use client";
import { useState, useEffect, useRef } from "react";
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from "lucide-react";
export default function Footer() {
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
    return (<footer ref={sectionRef} className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className={`grid md:grid-cols-4 gap-8 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}>
          {/* Brand Info */}
          <div className="space-y-4">
            <img src="/placeholder.svg?height=40&width=120" alt="Yellow Kitchens" className="h-10 w-auto hover:scale-105 transition-transform duration-300"/>
            <p className="text-gray-400 leading-relaxed">
              Your favorite food delivery partner bringing delicious meals right to your doorstep.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-yellow-500 transition-all duration-300 hover:scale-110 group">
                <Facebook className="h-5 w-5 group-hover:animate-bounce-custom"/>
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-yellow-500 transition-all duration-300 hover:scale-110 group">
                <Instagram className="h-5 w-5 group-hover:animate-bounce-custom"/>
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-yellow-500 transition-all duration-300 hover:scale-110 group">
                <Twitter className="h-5 w-5 group-hover:animate-bounce-custom"/>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-yellow-500">Quick Links</h3>
            <ul className="space-y-2">
              {["Home", "Restaurants", "Specialities", "About Us"].map((link) => (<li key={link}>
                  <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors duration-200 hover:translate-x-1 inline-block">
                    {link}
                  </a>
                </li>))}
            </ul>
          </div>

          {/* Specialities */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-yellow-500">Specialities</h3>
            <ul className="space-y-2">
              {["Burger", "Pizza", "Pasta", "Salads"].map((item) => (<li key={item}>
                  <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors duration-200 hover:translate-x-1 inline-block">
                    {item}
                  </a>
                </li>))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-yellow-500">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-4 w-4 text-yellow-500"/>
                <span>+1 234 567 890</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail className="h-4 w-4 text-yellow-500"/>
                <span>info@yellowkitchens.com</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <MapPin className="h-4 w-4 text-yellow-500"/>
                <span>Paris, France</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2025 Yellow Kitchens. All rights reserved. Made with ❤️ for food lovers.
          </p>
        </div>
      </div>
    </footer>);
}
