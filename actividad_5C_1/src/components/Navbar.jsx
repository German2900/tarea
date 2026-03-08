import { Link } from "react-router-dom";
import { useAuth } from "../security/authContext";

function Navbar() {
    const { logout } = useAuth();

    return (
        <nav style={{ 
            padding: "15px", 
            backgroundColor: "#2c3e50", 
            display: "flex", 
            gap: "20px", 
            alignItems: "center",
            marginBottom: "20px"
        }}>
            {/* Usamos Link en lugar de etiquetas <a> para no recargar la página */}
            <Link to="/dashboard" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Dashboard</Link>
            <Link to="/users" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Usuarios</Link>
            <Link to="/profile" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Perfil</Link>
            
            <button 
                onClick={logout} 
                style={{ 
                    marginLeft: "auto", 
                    padding: "8px 15px", 
                    backgroundColor: "#e74c3c", 
                    color: "white", 
                    border: "none", 
                    borderRadius: "5px", 
                    cursor: "pointer" 
                }}
            >
                Cerrar Sesión
            </button>
        </nav>
    );
}

export default Navbar;