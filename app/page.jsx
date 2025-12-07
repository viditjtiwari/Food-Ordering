"use client";
import { useState, useEffect } from "react";
import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import FeaturesSection from "@/components/features-section";
import RestaurantsSection from "@/components/restaurants-section";
import NearbySection from "@/components/nearby-section";
import SpecialitiesSection from "@/components/specialities-section";
import MapSection from "@/components/map-section";
import InstagramSection from "@/components/instagram-section";
import Footer from "@/components/footer";
import { AuthProvider } from "@/contexts/auth-context";
import { CartProvider } from "@/contexts/cart-context";
export default function HomePage() {
    const [isLoaded, setIsLoaded] = useState(false);
    useEffect(() => {
        setIsLoaded(true);
    }, []);
    return (<AuthProvider>
      <CartProvider>
        <div className={`min-h-screen transition-opacity duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
          <Header />
          <main>
            <HeroSection />
            <FeaturesSection />
            <RestaurantsSection />
            <NearbySection />
            <SpecialitiesSection />
            <MapSection />
            <InstagramSection />
          </main>
          <Footer />
        </div>
      </CartProvider>
    </AuthProvider>);
}
