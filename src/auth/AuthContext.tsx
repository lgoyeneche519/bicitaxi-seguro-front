import { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "pasajero" | "conductor" | "admin" | "movilidad";

export interface User {
    name: string;
    email: string;
    role: UserRole;
}

interface AuthContextType {
    user: User | null;
    login: (user: User) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(() => {
        const raw = localStorage.getItem("bicitaxi:user");
        return raw ? JSON.parse(raw) : null;
    });

    const login = (u: User) => {
        setUser(u);
        localStorage.setItem("bicitaxi:user", JSON.stringify(u));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("bicitaxi:user");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
}
