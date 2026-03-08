import { Link } from "react-router-dom";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();

    return (
        <div>
            <h1>Home</h1>
            <Link to="/login">Login</Link>
            
            <Button 
              text="Iniciar sesion"
              action={()=>{
                navigate("/login")
              }}
              type="primary"
            />

        </div>
    )
}

export default Home;