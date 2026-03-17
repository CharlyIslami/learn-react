import { useState, useEffect } from "react";

function DaftarUser() {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const ambilUsers = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                const data = await response.json();
                setUsers(data);
                setIsLoading(false);
            } catch(error) {
                console.log('Error:', error);
                setIsLoading(false);
            }
        }
        ambilUsers();
    }, []);

    return(
        <div>
            <h1>Daftar User</h1>

            {isLoading ? (
                <p>Loading...</p>
            ) : (
                <ul>
                    {users.map((user) => (
                        <li key={user.id}>
                            <p>Nama: {user.name}</p>
                            <p>Email: {user.email}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default DaftarUser;