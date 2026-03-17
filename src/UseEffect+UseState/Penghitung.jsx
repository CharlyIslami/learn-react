import { useEffect, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Kamu sudah klik ${count} kali`;
  }, [count]);
  // ^^^^^^^ jalankan setiap kali count berubah

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Tambah
      </button>
    </div>
  );
}

export default Counter;