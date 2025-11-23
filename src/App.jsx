import { Canvas } from "@react-three/fiber";
import { Experience } from "./components/Experience";
import { Interface } from "./components/UI/Interface";
import "./App.css";

function App() {
  return (
    <>
      <Canvas
        shadows
        camera={{ position: [0, 3, 8], fov: 45 }}
      >
        <color attach="background" args={["#1a1a1a"]} />
        <Experience />
      </Canvas>
      <Interface />
    </>
  );
}

export default App;
