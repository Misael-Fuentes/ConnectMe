import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "../context/AuthPages.jsx";
import RegisterUser from "../pages/Home.jsx";
import AboutUs from "../pages/SobreNos.jsx";
import Contact from "../pages/Contato.jsx";
import ManageUsers from "../pages/Login.jsx";
import ManageContacts from "../pages/Dashboard.jsx";

function ProtectedRoute({children}) {
    const { authenticated } = useAuth();

    if(!authenticated) {
        return <Navigate to="/" replace />
    }

    return children;
}

function AppRoutes() {
    return (
        <AuthProvider>
            <Routes>
                <Route path="/" element={<RegisterUser />} />
                <Route path="/sobrenos" element={<AboutUs />} />
                <Route path="/contato" element={<Contact />} /> 
                <Route path="/login" element={<ManageUsers />} />
                <Route path="/dashboard" element={
                    <ProtectedRoute>
                        <ManageContacts />
                    </ProtectedRoute>
                }/>
                <Route path="/*" element={<Navigate to="/" />} />
            </Routes>
        </AuthProvider>
    )
}

export default AppRoutes;