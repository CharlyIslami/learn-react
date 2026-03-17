import { useState } from "react";

function LikeButton() {
    const [count, setCount] = useState(0);

    return(
        <div>
            <p>Like: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Tambah Like
            </button>
        </div>
    )
} 

function ToggleGelap() {
    const [isGelap, setIsGelap] = useState(false);

    
    return(
        <div>
            <p>{isGelap ? "Mode Gelap" : "Mode Terang"}</p>
            <button onClick={() => setIsGelap(!isGelap)}>
                Ubah tema
            </button>
        </div>
    )
}

export { LikeButton, ToggleGelap };