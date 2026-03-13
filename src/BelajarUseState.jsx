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

export default Keranjang;