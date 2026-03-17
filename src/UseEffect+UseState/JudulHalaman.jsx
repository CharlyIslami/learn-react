import { useEffect, useState } from "react";

function JudulHalaman() {
    const [nama, setNama] = useState('');

    const handleNama = (event) => {
        setNama(event.target.value)
    }

    useEffect(() => {
        document.title = nama ? `Halo, ${nama}` : 'Halo, siapa kamu';
    }, [nama]);

    return(
        <div>
            <input type="text" onChange={handleNama}/>
        </div>
    )
}

export default JudulHalaman;