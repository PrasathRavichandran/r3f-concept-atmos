import { Canvas } from "@react-three/fiber";
import "./App.css";
import Experience from "./components/Experience";

function App() {
  return (
    <>
      <Canvas
        camera={{
          position: [0, 0, 5],
          fov: 50,
        }}
      >
        <color args={["#ececec"]} attach={"background"} />
        <Experience />
      </Canvas>
    </>
  );
}

export default App;
