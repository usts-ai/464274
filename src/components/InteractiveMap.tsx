import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

interface CountryHoverInfo {
  name: string;
  population: string;
  owned: boolean;
}

// Liste de quelques pays avec leurs infos pour la démo
const countriesInfo: Record<string, CountryHoverInfo> = {
  'France': { name: 'France', population: '67 millions', owned: true },
  'Allemagne': { name: 'Allemagne', population: '83 millions', owned: false },
  'Espagne': { name: 'Espagne', population: '47 millions', owned: true },
  'Italie': { name: 'Italie', population: '60 millions', owned: false },
  'Royaume-Uni': { name: 'Royaume-Uni', population: '67 millions', owned: true },
  'Portugal': { name: 'Portugal', population: '10 millions', owned: false },
  'Belgique': { name: 'Belgique', population: '11 millions', owned: true },
};

const Globe = () => {
  const globeRef = useRef<THREE.Mesh>(null);
  const [hoveredCountry, setHoveredCountry] = useState<CountryHoverInfo | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const { size, viewport } = useThree();
  
  // Créer un matériau stylisé au lieu d'utiliser des textures externes
  const earthMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#1E88E5'),
    emissive: new THREE.Color('#072F5F'),
    metalness: 0.3,
    roughness: 0.7,
  });
  
  useFrame(({ clock }) => {
    if (globeRef.current) {
      // Rotation lente du globe
      globeRef.current.rotation.y = clock.getElapsedTime() * 0.05;
    }
  });
  
  // Simuler l'interaction avec le globe
  const handleGlobePointerMove = (e: React.PointerEvent) => {
    // Convertir les coordonnées de la souris en coordonnées normalisées (-1 à 1)
    const x = (e.clientX / size.width) * 2 - 1;
    const y = -(e.clientY / size.height) * 2 + 1;
    
    setPosition({
      x: (e.clientX / viewport.width) * viewport.factor,
      y: -(e.clientY / viewport.height) * viewport.factor + viewport.height / viewport.factor,
    });
    
    // Simuler la détection de pays (pour la démo)
    const countryNames = Object.keys(countriesInfo);
    const randomIndex = Math.floor(Math.abs(x * y * 100)) % countryNames.length;
    const selectedCountry = countryNames[randomIndex];
    
    setHoveredCountry(countriesInfo[selectedCountry]);
  };
  
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
      <mesh 
        ref={globeRef}
        onPointerMove={handleGlobePointerMove}
        onPointerLeave={() => setHoveredCountry(null)}
      >
        <sphereGeometry args={[2.5, 64, 64]} />
        <primitive object={earthMaterial} attach="material" />
      </mesh>
      {hoveredCountry && (
        <Html position={[position.x, position.y, 0]}>
          <div className="country-info bg-opacity-80 bg-black text-white p-3 rounded-lg shadow-lg">
            <h3 className="font-bold text-lg">{hoveredCountry.name}</h3>
            <p>Population: {hoveredCountry.population}</p>
            <p className={hoveredCountry.owned ? "text-green-400" : "text-red-400"}>
              {hoveredCountry.owned ? "Possédé" : "Non possédé"}
            </p>
          </div>
        </Html>
      )}
      <OrbitControls 
        enablePan={false}
        enableZoom={true}
        zoomSpeed={0.5}
        rotateSpeed={0.5}
        minDistance={3}
        maxDistance={10}
      />
    </>
  );
};

// Composant HTML pour afficher des infos au survol
const Html: React.FC<{ position: [number, number, number], children: React.ReactNode }> = ({ position, children }) => {
  const divRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (divRef.current) {
      divRef.current.style.transform = `translate3d(${position[0]}px, ${position[1]}px, 0)`;
    }
  }, [position]);

  return (
    <div
      ref={divRef}
      className="absolute pointer-events-none z-10"
      style={{
        transform: `translate3d(${position[0]}px, ${position[1]}px, 0)`,
        top: '0',
        left: '0',
      }}
    >
      {children}
    </div>
  );
};

const InteractiveMap: React.FC = () => {
  return (
    <div className="w-full h-[600px] relative rounded-xl overflow-hidden shadow-2xl">
      <motion.div 
        className="absolute inset-0 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Canvas>
          <Globe />
        </Canvas>
      </motion.div>
      <div className="absolute bottom-5 left-5 z-20 bg-black bg-opacity-50 p-3 rounded-lg text-white">
        <p className="text-sm">Cliquez et faites glisser pour explorer</p>
        <p className="text-sm">Utilisez la molette pour zoomer</p>
      </div>
    </div>
  );
};

export default InteractiveMap;
