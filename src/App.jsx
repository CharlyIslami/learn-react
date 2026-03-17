import ProfileCard from "./ReactBasic/ProfileCard";
import NilaiSiswa from "./ReactBasic/NIlaiSiswa";
import { LikeButton } from "./UseState/Counter";
import { ToggleGelap } from "./UseState/Counter";
import FormNama from "./UseState/FormNama";
import { Keranjang, Sapaan, FormLogin, StatusLampu, KalkulatorSederhana } from "./UseState/BelajarUseState";
import Counter from "./UseEffect+UseState/Penghitung";
import JudulHalaman from "./UseEffect+UseState/JudulHalaman";
import {SalamPembuka, StopWatch} from "./UseEffect+UseState/BelajarUseEffect";
import DaftarUser from "./AsyncAwait/DaftarUser";
import DaftarTodo from "./AsyncAwait/DaftarTodo";


function App() {
  return (
    <div>
      <DaftarTodo />
    </div>
  );
}

export default App;