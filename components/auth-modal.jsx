"use client";
import { useState } from "react";
import { X, User, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
export default function AuthModal({ isOpen, onClose }) {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const { login, signup } = useAuth();
    if (!isOpen)
        return null;
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);
        if (!username.trim() || !password) {
            setError("All fields are required!");
            setIsLoading(false);
            return;
        }
        try {
            let success = false;
            if (isLogin) {
                success = await login(username.trim(), password);
                if (!success) {
                    setError("Invalid credentials!");
                }
            }
            else {
                success = await signup(username.trim(), password);
                if (!success) {
                    setError("Username already exists!");
                }
            }
            if (success) {
                onClose();
                setUsername("");
                setPassword("");
                setError("");
            }
        }
        catch (err) {
            setError("Something went wrong!");
        }
        finally {
            setIsLoading(false);
        }
    };
    const switchMode = () => {
        setIsLogin(!isLogin);
        setError("");
        setUsername("");
        setPassword("");
    };
    return (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-fadeInUp">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200">
          <X className="h-5 w-5"/>
        </button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-4">
            <User className="h-8 w-8 text-yellow-500"/>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">{isLogin ? "Welcome Back" : "Create Account"}</h2>
          <p className="text-gray-600 mt-2">{isLogin ? "Sign in to your account" : "Join our food community"}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <input type="text" id="username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white" placeholder={isLogin ? "Enter your username" : "Choose a username"} disabled={isLoading}/>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <input type={showPassword ? "text" : "password"} id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white" placeholder={isLogin ? "Enter your password" : "Choose a password"} disabled={isLoading}/>
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200">
                {showPassword ? <EyeOff className="h-5 w-5"/> : <Eye className="h-5 w-5"/>}
              </button>
            </div>
          </div>

          {error && (<div className="text-red-500 text-sm text-center bg-red-50 p-3 rounded-lg animate-fadeInUp">{error}</div>)}

          <button type="submit" disabled={isLoading} className="w-full bg-yellow-500 text-white py-3 px-4 rounded-lg font-bold hover:bg-yellow-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95">
            {isLoading ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button onClick={switchMode} className="ml-2 text-yellow-500 font-bold hover:text-yellow-600 transition-colors duration-200">
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>);
}
