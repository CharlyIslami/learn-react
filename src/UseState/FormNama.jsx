import { useState } from "react";

function FormNama() {
    const [nama, setNama] = useState('');
    const handleChange = (event) => {
        setNama(event.target.value);
    }

    return(
        <div>
            <input type="text" onChange={handleChange}/>
            <p>{nama ? `Halo, ${nama}` : "Halo, Siapa Kamu?"} </p>
        </div>
    )
}

export default FormNama;