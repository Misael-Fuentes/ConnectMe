import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

function AuthProvider({children}) {
    const [autenticado, setAutenticado] = useState(false);

    const login = () => setAutenticado(true);
    const logout = () => setAutenticado(false);

    return (
        <AuthContext.Provider value={{ autenticado, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

function useAuth() {
    return useContext(AuthContext);
}

export {
    AuthProvider,
    useAuth
};