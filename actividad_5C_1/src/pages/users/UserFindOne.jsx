import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Button from "../../components/Button";

function UserFindOne(){
    const { id } = useParams(); 
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            const response = await fetch(`https://fakestoreapi.com/users/${id}`);
            const data = await response.json();
            setUser(data);
        };
        fetchUser();
    }, [id]);

    if (!user) {
        return <h2 style={{ padding: "20px" }}>Cargando información...</h2>;
    }

    return(
        <div style={{ padding: "20px" }}>
            <h1>Detalle de Usuario</h1>
            <div style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "8px", maxWidth: "400px" }}>
                <p><strong>ID:</strong> {user.id}</p>
                <p><strong>Nombre:</strong> {user.name?.firstname} {user.name?.lastname}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Teléfono:</strong> {user.phone}</p>
                <p><strong>Ciudad:</strong> {user.address?.city}</p>
            </div>
            <br />
            <Button text="Volver a la list" action={() => navigate("/users")} type="primary" />
        </div>
    )
}

export default UserFindOne;