import { Float, OrbitControls } from "@react-three/drei";
import Background from "./Background";
import { Blimp } from "./Blimp";
import { Cloud } from "./Cloud";

function Experience() {
  return (
    <>
      <OrbitControls />
      <Background />
      <Float floatIntensity={2} speed={2}>
        <Blimp rotation-y={Math.PI} scale={[0.3, 0.3, 0.3]} position-y={0.1} />
      </Float>
      <Cloud position={[-2, 1, -3]} scale={[0.3, 0.3, 0.3]} opacity={0.8} />
      <Cloud position={[1.5, -0.5, -3]} scale={[0.2, 0.3, 0.4]} opacity={0.7} />
      <Cloud
        position={[2, -0.2, -2]}
        rotation-y={Math.PI / 9}
        scale={[0.3, 0.3, 0.4]}
        opacity={0.7}
      />
      <Cloud
        position={[1, -0.2, 12]}
        rotation-y={Math.PI / 9}
        scale={[0.4, 0.4, 0.4]}
        opacity={0.7}
      />
      <Cloud position={[-1, 1, -53]} scale={[0.5, 0.5, 0.5]} opacity={0.3} />
      <Cloud position={[5, -2, -50]} scale={[0.6, 0.6, 0.6]} opacity={0.3} />
      <Cloud position={[0, 1, -100]} scale={[0.8, 0.8, 0.8]} opacity={0.3} />
    </>
  );
}
export default Experience;
