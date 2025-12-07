"use client";
import { useState, useEffect, useRef } from "react";
import { Instagram, Heart, MessageCircle } from "lucide-react";
const instagramPosts = [
  {
    id: 1,
    image: "/placeholder.svg?height=300&width=300",
    likes: 234,
    comments: 12,
  },
  {
    id: 2,
    image: "/placeholder.svg?height=300&width=300",
    likes: 189,
    comments: 8,
  },
  {
    id: 3,
    image: "/placeholder.svg?height=300&width=300",
    likes: 456,
    comments: 23,
  },
  {
    id: 4,
    image: "/placeholder.svg?height=300&width=300",
    likes: 321,
    comments: 15,
  },
];
export default function InstagramSection() {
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
  return (<section ref={sectionRef} className="py-16 bg-gradient-to-br from-pink-50 to-purple-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className={`text-center mb-12 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}>
        <h2 className="text-3xl md:text-4xl font-serif font-light text-gray-900 mb-4">
          <span className="text-yellow-500">#YellowKitchens</span> <span className="text-gray-600">in instagram</span>
        </h2>
        <div className="flex items-center justify-center space-x-2 text-gray-600">
          <Instagram className="h-5 w-5" />
          <span>Follow us for daily food inspiration</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {instagramPosts.map((post, index) => (
          <div key={post.id} className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden cursor-pointer ${isVisible ? "animate-fadeInUp" : "opacity-0"}`} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="relative overflow-hidden">
              <img src={post.image || "/placeholder.svg"} alt={`Instagram post ${post.id}`} className={`w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500`} />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

              {/* Instagram Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex items-center space-x-4 text-white">
                  <div className="flex items-center space-x-1">
                    <Heart className="h-5 w-5" />
                    <span className="font-medium">{post.likes}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle className="h-5 w-5" />
                    <span className="font-medium">{post.comments}</span>
                  </div>
                </div>
              </div>

              {/* Instagram Icon */}
              <div className="absolute top-3 right-3 p-2 bg-white/20 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Instagram className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <button className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-bold hover:from-pink-600 hover:to-purple-700 transition-all duration-300 hover:scale-105">
          <Instagram className="h-5 w-5" />
          <span>Follow @YellowKitchens</span>
        </button>
      </div>
    </div>
  </section>);
}
