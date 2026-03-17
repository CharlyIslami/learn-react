import { useState, useEffect } from "react";

function DaftarTodo() {
    const [isLoading, setIsLoading] = useState(true);
    const [todos, setTodos] = useState([]);

    useEffect(() => {
        const ambilTodo = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/todos');
                const data = await response.json();
                setTodos(data);
                setIsLoading(false);
            } catch (error) {
                console.log('Error', error);
            }
        }
        ambilTodo();
    }, []);

    return(
        <div>
            <h1>Daftar Todo</h1>
            {isLoading ? (
                <p>Loading ....</p>
            ) : (
                <ul>
                    {todos.slice(0, 10).map((todo) => (
                        <div key={todo.id}>
                        <li>{todo.title}</li>
                        <li>{todo.completed ? 'Selesai' : 'Belum Selesai'}</li><br></br>
                        </div>
                    ))}
                </ul>
            )}  
        </div>
    );
}

export default DaftarTodo;