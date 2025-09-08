import "./App.css";
import Description from "./components/Description";
import Subtitle from "./components/Subtitle";
import Title from "./components/Title";

function App() {
  return (
    <>
      <div>
        <Title title="Hola!!" />
        <Subtitle subtitle="Este es el subtitulo" />
        <Description description="Maria" />
      </div>
    </>
  );
}

export default App;
