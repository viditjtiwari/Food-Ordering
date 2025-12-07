"use client";
import { User, Settings, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
export default function UserDropdown({ onClose }) {
    const { user, logout } = useAuth();
    const handleLogout = () => {
        logout();
        onClose();
    };
    return (<div className="absolute right-0 top-12 bg-white rounded-xl shadow-lg border border-gray-200 min-w-48 z-50 animate-fadeInUp">
      <div className="py-2">
        {user && (<div className="px-4 py-3 border-b border-gray-100">
            <p className="text-sm text-gray-500">Signed in as</p>
            <p className="font-medium text-gray-900">{user.username}</p>
          </div>)}

        <button onClick={() => {
            alert("Profile page coming soon!");
            onClose();
        }} className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:bg-gray-50 transition-colors duration-200">
          <User className="h-4 w-4"/>
          <span>Profile</span>
        </button>

        <button onClick={() => {
            alert("Settings page coming soon!");
            onClose();
        }} className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:bg-gray-50 transition-colors duration-200">
          <Settings className="h-4 w-4"/>
          <span>Settings</span>
        </button>

        {user && (<button onClick={handleLogout} className="w-full flex items-center space-x-3 px-4 py-3 text-left text-red-600 hover:bg-red-50 transition-colors duration-200">
            <LogOut className="h-4 w-4"/>
            <span>Logout</span>
          </button>)}
      </div>
    </div>);
}
