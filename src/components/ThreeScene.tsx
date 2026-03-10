import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Environment, Stars, useScroll, ScrollControls, Scroll } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'motion/react';

// Simple Coffee Bean Component
const CoffeeBean = ({ position, rotation, scale = 1 }: { position: [number, number, number], rotation: [number, number, number], scale?: number }) => {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh position={position} rotation={rotation} scale={scale}>
        <sphereGeometry args={[0.5, 32, 16]} />
        <meshStandardMaterial color="#3d2b1f" roughness={0.3} metalness={0.1} />
        {/* Add a little crease to make it look like a bean */}
        <mesh position={[0, 0, 0.45]} scale={[0.1, 0.8, 0.1]}>
          <boxGeometry />
          <meshStandardMaterial color="#1a0f0a" />
        </mesh>
      </mesh>
    </Float>
  );
};

// Simple Coffee Cup Component
const CoffeeCup = ({ position, scale = 1 }: { position: [number, number, number], scale?: number }) => {
  const steamRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (steamRef.current) {
      steamRef.current.children.forEach((particle, i) => {
        particle.position.y += 0.01;
        particle.scale.setScalar(particle.scale.x * 0.99);
        if (particle.position.y > 2) {
          particle.position.y = 1;
          particle.scale.setScalar(0.2 + Math.random() * 0.3);
        }
      });
    }
  });

  return (
    <group position={position} scale={scale}>
      {/* Cup Body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1, 0.8, 2, 32]} />
        <meshStandardMaterial color="#f5ebe0" roughness={0.1} />
      </mesh>
      {/* Handle */}
      <mesh position={[1, 0.2, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.4, 0.1, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#f5ebe0" roughness={0.1} />
      </mesh>
      {/* Coffee inside */}
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.92, 0.92, 0.2, 32]} />
        <meshStandardMaterial color="#2a1810" roughness={0.05} metalness={0.2} />
      </mesh>
      {/* Steam Particles */}
      <group ref={steamRef}>
        {Array.from({ length: 10 }).map((_, i) => (
          <mesh key={i} position={[(Math.random() - 0.5) * 0.5, 1 + Math.random(), (Math.random() - 0.5) * 0.5]}>
            <sphereGeometry args={[0.2, 8, 8]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.1} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

// Farm Scene Elements
const FarmScene = () => {
  return (
    <group position={[0, -10, -20]}>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#2d4a22" />
      </mesh>
      {/* Simple Trees/Plants */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh key={i} position={[Math.sin(i) * 20, 0, Math.cos(i) * 20]}>
          <cylinderGeometry args={[0.1, 0.2, 3]} />
          <meshStandardMaterial color="#4d2c19" />
          <mesh position={[0, 1.5, 0]}>
            <sphereGeometry args={[1]} />
            <meshStandardMaterial color="#1e3a11" />
          </mesh>
        </mesh>
      ))}
    </group>
  );
};

// Main Scene Logic
const SceneContent = () => {
  const scroll = useScroll();
  const groupRef = useRef<THREE.Group>(null);
  const cupRef = useRef<THREE.Group>(null);
  const beansRef = useRef<THREE.Group>(null);
  const farmRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const offset = scroll.offset; // 0 to 1

    // Camera movement based on scroll
    // Hero: 0.0 - 0.2
    // Farm: 0.2 - 0.4
    // Process: 0.4 - 0.6
    // Roast: 0.6 - 0.8
    // Shop: 0.8 - 1.0

    state.camera.position.z = 10 - offset * 60;
    state.camera.position.x = Math.sin(offset * Math.PI * 2) * 5;
    state.camera.position.y = Math.cos(offset * Math.PI) * 2;
    state.camera.lookAt(0, 0, -offset * 60);

    // Rotate cup in hero
    if (cupRef.current) {
      cupRef.current.rotation.y = offset * Math.PI * 2;
      cupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;
      // Fade out cup after hero
      cupRef.current.visible = offset < 0.3;
    }

    // Move beans throughout
    if (beansRef.current) {
      beansRef.current.children.forEach((bean, i) => {
        bean.rotation.x += 0.01;
        bean.rotation.y += 0.01;
        bean.position.y += Math.sin(state.clock.elapsedTime + i) * 0.005;
      });
    }

    // Farm visibility
    if (farmRef.current) {
      farmRef.current.visible = offset > 0.1 && offset < 0.5;
      farmRef.current.position.z = -20 + (offset - 0.2) * 20;
    }
  });

  return (
    <group ref={groupRef}>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} />
      <Environment preset="sunset" />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />

      {/* Hero Section Objects */}
      <group ref={cupRef} position={[2, 0, 0]}>
        <CoffeeCup position={[0, 0, 0]} scale={1.5} />
        {/* Steam particles could go here */}
      </group>

      {/* Floating Beans */}
      <group ref={beansRef}>
        {Array.from({ length: 30 }).map((_, i) => (
          <CoffeeBean 
            key={i} 
            position={[
              (Math.random() - 0.5) * 20, 
              (Math.random() - 0.5) * 20, 
              -i * 3
            ]} 
            rotation={[Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]}
            scale={0.3 + Math.random() * 0.7}
          />
        ))}
      </group>

      {/* Farm Scene */}
      <group ref={farmRef}>
        <FarmScene />
      </group>
    </group>
  );
};

export const ThreeScene = () => {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas>
        <ScrollControls pages={6} damping={0.2}>
          <SceneContent />
        </ScrollControls>
      </Canvas>
    </div>
  );
};
