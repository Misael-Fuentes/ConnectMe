import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "../context/AuthPages.jsx";
import Home from "../pages/Home.jsx";
import SobreNos from "../pages/SobreNos.jsx";
import Contato from "../pages/Contato.jsx";
import Login from "../pages/Login.jsx";
import Dashboard from "../pages/Dashboard.jsx";

function RutaProtegida({children}) {
    const { autenticado } = useAuth();

    if(!autenticado) {
        return <Navigate to="/" replace />
    }

    return children;
}

function AppRoutes() {
    return (
        <AuthProvider>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/sobrenos" element={<SobreNos/>} />
                <Route path="/contato" element={<Contato />} /> 
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={
                    <RutaProtegida>
                        <Dashboard />
                    </RutaProtegida>
                }/>
                <Route path="/*" element={<Navigate to="/" />} />
            </Routes>
        </AuthProvider>
    )
}

export default AppRoutes;