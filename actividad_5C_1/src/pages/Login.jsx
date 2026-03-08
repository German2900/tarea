import { useState } from "react";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../security/authContext";
import Swal from "sweetalert2";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      Swal.fire("Error", "El usuario y contraseña son obligatorios", "warning");
      return;
    }

    const success = await login(username, password);
    if (success) {
      navigate("/dashboard");
    } else {
      Swal.fire("Error", "Credenciales inválidas", "error");
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    boxSizing: "border-box" 
  };

  return (
    <div style={{ 
      fontFamily: "Arial, sans-serif",
      maxWidth: "320px", 
      margin: "50px auto", 
      padding: "30px",
      border: "1px solid #ddd",
      borderRadius: "8px",
      textAlign: "center"
    }}>
      <h2 style={{ marginBottom: "20px" }}>Iniciar Sesión</h2>
      
      <input
        style={inputStyle}
        type="text"
        placeholder="Nombre de usuario"
        onChange={(event) => setUsername(event.target.value)}
      />

      <input
        style={inputStyle}
        type="password"
        placeholder="Contraseña"
        onChange={(event) => setPassword(event.target.value)}
      />

      <div style={{ marginTop: "10px" }}>
        <Button text="Entrar" action={handleLogin} type="primary" />
      </div>
    </div>
  );
}

export default Login;