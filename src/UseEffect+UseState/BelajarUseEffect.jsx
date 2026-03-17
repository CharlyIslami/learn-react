import { useEffect, useState } from "react";

function SalamPembuka() {
  useEffect(() => {
    alert("Selamat datang di aplikasi ku!");
  }, []);

  return (
    <div>
      <p>Halo! Selamat Datang</p>
    </div>
  );
}

function StopWatch() {
  const [detik, setDetik] = useState(0);

  useEffect(() => {
    setInterval(() => {
      setDetik((prevDetik) => prevDetik + 1);
    }, 1000);
  }, []);

  return(
    <div>
        <p>Waktu: {detik} detik</p>
    </div>
  )
}

export { SalamPembuka, StopWatch };
