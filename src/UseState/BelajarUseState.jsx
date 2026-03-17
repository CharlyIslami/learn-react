import { useState } from "react";

function Keranjang() {
    const [jumlahItem, setjumlahItem] = useState(0);

    return(
        <div>
            <p>Keranjang: {jumlahItem}item</p>
            <button onClick={() => setjumlahItem(jumlahItem + 1)}>Tambah</button>
            <button onClick={() => setjumlahItem(jumlahItem - 1)}>Kurang</button>
        </div>
    )
}

function Sapaan() {
    const [nama, setNama] = useState('');
    const handleNama = (event) => {
        setNama(event.target.value);
    }

    return(
        <div>
            <input type="text" onChange={handleNama}/>
            <p>{nama ? `Halo, ${nama}` : "Halo, Siapa Kamu?"} </p>
        </div>
    )
}

function FormLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleEmail = (event) => {
        setEmail(event.target.value);
    }

    const handlePassword = (event) => {
        setPassword(event.target.value);
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        alert(`Email: ${email}\nPassword: ${password}`);
    }

    return(
        <div>
            <form onSubmit={handleSubmit}>
                <label>Email:</label>
                <input type="text" onChange={handleEmail}/><br></br>
                <label>Password:</label>
                <input type="password" onChange={handlePassword}/><br /><br />
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

function StatusLampu() {
    const [isNyala, setIsNyala] = useState(false);

    return(
        <div>
            <p>{isNyala ? "Lampu Menyala" : "Lampu Mati"}</p>
            <button onClick={ () => setIsNyala(!isNyala) }>{isNyala ? "Matikan" : "Hidupkan"}</button>
        </div>
    )
}

function KalkulatorSederhana() {
    const [angka1, setAngka1] = useState(0);
    const [angka2, setAngka2] = useState(0);
    const [hasil, setHasil] = useState(0);

    const handleNumber1 = (event) => {
        setAngka1(Number(event.target.value));
    }
    const handleNumber2 = (event) => {
        setAngka2(Number(event.target.value));
    }

    const handleTambah = () => {
        setHasil(angka1 + angka2);
    }
    const handleKurang = () => {
        setHasil(angka1 - angka2);
    }
    const handleKali = () => {
        setHasil(angka1 * angka2);
    }
    const handleBagi = () => {
        setHasil(angka1 / angka2);
    }
    
    return(
        <div>
            <input type="number" onChange={handleNumber1}/>
            <input type="number" onChange={handleNumber2}/>

            <button onClick={handleTambah}>Tambah</button>
            <button onClick={handleKurang}>Kurang </button>
            <button onClick={handleKali}>Kali </button>
            <button onClick={handleBagi}>Bagi</button>

            <p>Hasil: {hasil}</p>
        </div>
    )
}

export { Keranjang, Sapaan, FormLogin, StatusLampu, KalkulatorSederhana };