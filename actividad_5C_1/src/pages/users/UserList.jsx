import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import Swal from "sweetalert2";

function UserList() {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();

    const getUsers = async () => {
        const response = await fetch('https://fakestoreapi.com/users');
        const data = await response.json();
        setUsers(data);
    }

    useEffect(() => {
        getUsers();
    }, []);

    // Consumo del servicio DELETE
    const handleDelete = async (id) => {
        const confirm = await Swal.fire({
            title: 'Estás seguro?',
            text: "No podrás revertir esto",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, borrar',
            cancelButtonText: 'Cancelar'
        });

        if (confirm.isConfirmed) {
            await fetch(`https://fakestoreapi.com/users/${id}`, { method: 'DELETE' });
            // Actualizamos la tabla 
            setUsers(users.filter(user => user.id !== id));
            Swal.fire('El usuario ha sido eliminado.');
        }
    };

    const handleCreate = async () => {
        const { value: formValues } = await Swal.fire({
            title: 'Nuevo Usuario',
            html:
                '<input id="swal-input-name" class="swal2-input" placeholder="Nombre">' +
                '<input id="swal-input-email" class="swal2-input" placeholder="Email">',
            focusConfirm: false,
            showCancelButton: true,
            confirmButtonText: 'Crear',
            preConfirm: () => {
                const name = document.getElementById('swal-input-name').value;
                const email = document.getElementById('swal-input-email').value;
                if (!name || !email) {
                    Swal.showValidationMessage('Ambos campos son obligatorios');
                }
                return { name, email };
            }
        });

        if (formValues) {
            const response = await fetch('https://fakestoreapi.com/users', {
                method: 'POST',
                body: JSON.stringify({
                    email: formValues.email,
                    username: formValues.name,
                    name: { firstname: formValues.name, lastname: '' }
                })
            });
            const data = await response.json();
            
            setUsers([...users, { ...data, id: users.length + 1, name: { firstname: formValues.name }, email: formValues.email }]);
            Swal.fire('¡Creado!', 'Usuario creado exitosamente', 'success');
        }
    };

    return(
        <div style={{ padding: "20px" }}>
            <h1>User List</h1>
            <Button text="Crear nuevo usuario" action={handleCreate} type="primary" />
            <hr />
            
            <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
                <thead style={{ backgroundColor: "#f5f5f5" }}>
                    <tr>
                        <th style={{ padding: "12px", textAlign: "left", borderBottom: "1px solid #ddd" }}>Nombre</th>
                        <th style={{ padding: "12px", textAlign: "left", borderBottom: "1px solid #ddd" }}>Email</th>
                        <th style={{ padding: "12px", textAlign: "left", borderBottom: "1px solid #ddd" }}>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id} style={{ borderBottom: "1px solid #ddd" }}>
                            <td style={{ padding: "12px" }}>{user.name?.firstname} {user.name?.lastname}</td>
                            <td style={{ padding: "12px" }}>{user.email}</td>
                            <td style={{ padding: "12px" }}>
                                <Button text="Ver" action={() => navigate(`/users/${user.id}`)} type="primary" />
                                <Button text="Borrar" action={() => handleDelete(user.id)} type="secondary" />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default UserList;