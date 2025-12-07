"use client";
import { createContext, useContext, useState, useEffect } from "react";
const AuthContext = createContext(undefined);
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        // Check for existing user on mount
        const currentUser = localStorage.getItem("currentUser");
        if (currentUser) {
            setUser({ username: currentUser });
        }
        setIsLoading(false);
    }, []);
    const getUsers = () => {
        return JSON.parse(localStorage.getItem("users") || "{}");
    };
    const setUsers = (users) => {
        localStorage.setItem("users", JSON.stringify(users));
    };
    const login = async (username, password) => {
        const users = getUsers();
        if (users[username] && users[username] === password) {
            const newUser = { username };
            setUser(newUser);
            localStorage.setItem("currentUser", username);
            return true;
        }
        return false;
    };
    const signup = async (username, password) => {
        const users = getUsers();
        if (users[username]) {
            return false; // User already exists
        }
        users[username] = password;
        setUsers(users);
        const newUser = { username };
        setUser(newUser);
        localStorage.setItem("currentUser", username);
        return true;
    };
    const logout = () => {
        setUser(null);
        localStorage.removeItem("currentUser");
    };
    return <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>{children}</AuthContext.Provider>;
}
export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
