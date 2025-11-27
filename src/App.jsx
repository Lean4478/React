import NavBar from "./components/navbar";
import ItemListContainer from "./components/ItemListContainer";
import "./App.css";

function App() {
  return (
    <>
      <NavBar />
      <div className="main-content">
        <ItemListContainer greeting="¡Bienvenido a GoAuto! Elegí tu próximo auto 🚗" />
      </div>
    </>
  );
}

export default App;
