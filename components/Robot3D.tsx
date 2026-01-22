import React, { useRef, useState } from 'react';
import { Canvas, useFrame, ThreeElements } from '@react-three/fiber';
import { PerspectiveCamera, Environment, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Extend the global JSX namespace to include Three.js elements
declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

const RobotHead = () => {
  const groupRef = useRef<THREE.Group>(null);
  const eyesRef = useRef<THREE.Group>(null);
  
  // Mouse interaction state
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle idle rotation
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        (state.mouse.x * Math.PI) / 4,
        0.1
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        (-state.mouse.y * Math.PI) / 4,
        0.1
      );
    }
  });

  return (
    <group ref={groupRef} dispose={null} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
      {/* Head Main Shape */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.8, 2.2, 1.6]} />
        <meshStandardMaterial 
            color="#1a1a1a" 
            roughness={0.3} 
            metalness={0.8}
            envMapIntensity={1.5}
        />
      </mesh>

      {/* Face Plate */}
      <mesh position={[0, 0, 0.81]}>
        <planeGeometry args={[1.4, 1.6]} />
        <meshStandardMaterial color="#050505" roughness={0.1} metalness={0.9} />
      </mesh>

      {/* Eyes Container */}
      <group ref={eyesRef} position={[0, 0.2, 0.82]}>
        {/* Left Eye */}
        <mesh position={[-0.35, 0, 0]}>
          <circleGeometry args={[0.2, 32]} />
          <meshBasicMaterial color={hovered ? "#ff0055" : "#00ffff"} toneMapped={false} />
        </mesh>
        {/* Right Eye */}
        <mesh position={[0.35, 0, 0]}>
          <circleGeometry args={[0.2, 32]} />
          <meshBasicMaterial color={hovered ? "#ff0055" : "#00ffff"} toneMapped={false} />
        </mesh>
      </group>

      {/* Side Details (Ears) */}
      <mesh position={[1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.4, 0.4, 0.8, 32]} />
        <meshStandardMaterial color="#333" metalness={0.8} />
      </mesh>
      <mesh position={[-1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.4, 0.4, 0.8, 32]} />
        <meshStandardMaterial color="#333" metalness={0.8} />
      </mesh>

      {/* Top Antenna */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.5]} />
        <meshStandardMaterial color="#555" metalness={1} />
      </mesh>
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.1]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={2} toneMapped={false} />
      </mesh>

      {/* Neck */}
      <mesh position={[0, -1.5, 0]}>
        <cylinderGeometry args={[0.6, 0.8, 1]} />
        <meshStandardMaterial color="#222" metalness={0.6} />
      </mesh>
      
      {/* Glow Effect Plane behind eyes for bloom-like feel (simulated) */}
      <pointLight position={[0, 0.2, 1]} distance={2} intensity={hovered ? 3 : 1.5} color={hovered ? "#ff0055" : "#00ffff"} />
    </group>
  );
};

const Robot3D: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[500px]">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 6]} />
        <Environment preset="city" />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#00ffff" />
        
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
            <RobotHead />
        </Float>
        
        <Sparkles count={50} scale={10} size={2} speed={0.4} opacity={0.5} color="#00ffff" />
      </Canvas>
    </div>
  );
};

export default Robot3D;