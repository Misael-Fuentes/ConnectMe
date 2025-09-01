// Dependências
import { createContext, useContext, useState } from "react";

// Criar contexto
const AuthContext = createContext();

// Provider
function AuthProvider({children}) {
    const [authenticated, setAuthenticated] = useState(false);

    const login = () => setAuthenticated(true);
    const logout = () => setAuthenticated(false);

    return (
        <AuthContext.Provider value={{ authenticated, login, logout }}>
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