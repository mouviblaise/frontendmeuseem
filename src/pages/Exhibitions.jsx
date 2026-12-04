import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Billboard, Float, RoundedBox, OrbitControls } from '@react-three/drei';
import '../styles/collections.css';
import '../styles/collections-3d.css';

const collections = [
  {
    id: 'numerique',
    number: '01',
    title: 'Intelligence artificielle & numérique',
    category: 'LE MONDE DIGITAL',
    description:
      "Des premiers grands bouleversements du numérique aux intelligences artificielles de demain, découvrez comment la technologie transforme notre manière de vivre, de travailler et de communiquer.",
    icon: 'bi-cpu',
    year: '2006 — 2046',
    color: 'blue',
    hex: '#2563eb',
    shape: 'chip',
    tags: ['Intelligence artificielle', 'Robotique', 'Internet']
  },
  {
    id: 'sante',
    number: '02',
    title: 'Santé, médecine & vivant',
    category: 'LA SCIENCE DU VIVANT',
    description:
      "Explorez les découvertes qui repoussent les limites de la médecine, de la génétique et de la biologie, et imaginez les possibilités de la santé de demain.",
    icon: 'bi-heart-pulse',
    year: '2006 — 2046',
    color: 'pink',
    hex: '#ec4899',
    shape: 'dna',
    tags: ['Biotechnologie', 'Génétique', 'Médecine']
  },
  {
    id: 'planete',
    number: '03',
    title: 'Environnement & énergie',
    category: 'DEMAIN, UNE PLANÈTE DURABLE',
    description:
      "Des énergies renouvelables aux innovations écologiques, découvrez les idées et les technologies qui pourraient contribuer à construire un avenir plus durable.",
    icon: 'bi-globe-americas',
    year: '2006 — 2046',
    color: 'green',
    hex: '#16a34a',
    shape: 'earth',
    tags: ['Énergies propres', 'Climat', 'Écologie']
  },
  {
    id: 'espace',
    number: '04',
    title: 'Espace & exploration',
    category: 'AU-DELÀ DE NOS FRONTIÈRES',
    description:
      "Des grandes découvertes astronomiques aux futures explorations spatiales, partez à la rencontre des innovations qui élargissent notre compréhension de l'univers.",
    icon: 'bi-stars',
    year: '2006 — 2046',
    color: 'purple',
    hex: '#7c3aed',
    shape: 'saturn',
    tags: ['Astronomie', 'Exploration', 'Aérospatial']
  },
  {
    id: 'mobilite',
    number: '05',
    title: 'Mobilité & transports',
    category: 'BOUGER AUTREMENT',
    description:
      "Véhicules électriques, transports intelligents et nouvelles formes de déplacement : découvrez comment nos mobilités évoluent et pourraient se réinventer.",
    icon: 'bi-car-front',
    year: '2006 — 2046',
    color: 'orange',
    hex: '#f97316',
    shape: 'car',
    tags: ['Mobilité électrique', 'Autonomie', 'Transport']
  },
  {
    id: 'sciences',
    number: '06',
    title: 'Sciences & découvertes',
    category: "COMPRENDRE L'INCONNU",
    description:
      "Des avancées scientifiques inattendues aux expériences les plus audacieuses, découvrez les idées qui repoussent les frontières de la connaissance humaine.",
    icon: 'bi-lightbulb',
    year: '2006 — 2046',
    color: 'cyan',
    hex: '#06b6d4',
    shape: 'atom',
    tags: ['Recherche', 'Physique', 'Innovation']
  }
];

/* ---------- OBJETS 3D ---------- */

function Shape({ type, color }) {
  const mat = { color, roughness: 0.3, metalness: 0.25 };

  switch (type) {
    case 'chip':
      return (
        <group rotation={[-0.5, 0, 0]}>
          <RoundedBox args={[1.6, 1.6, 0.22]} radius={0.08} smoothness={4}>
            <meshStandardMaterial {...mat} />
          </RoundedBox>
          <mesh position={[0, 0, 0.14]}>
            <boxGeometry args={[0.8, 0.8, 0.1]} />
            <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.6} />
          </mesh>
          {[-0.55, -0.18, 0.18, 0.55].map((p) => (
            <group key={p}>
              <mesh position={[p, 0.95, 0]}><boxGeometry args={[0.1, 0.3, 0.06]} /><meshStandardMaterial color="#94a3b8" metalness={0.8} /></mesh>
              <mesh position={[p, -0.95, 0]}><boxGeometry args={[0.1, 0.3, 0.06]} /><meshStandardMaterial color="#94a3b8" metalness={0.8} /></mesh>
              <mesh position={[0.95, p, 0]}><boxGeometry args={[0.3, 0.1, 0.06]} /><meshStandardMaterial color="#94a3b8" metalness={0.8} /></mesh>
              <mesh position={[-0.95, p, 0]}><boxGeometry args={[0.3, 0.1, 0.06]} /><meshStandardMaterial color="#94a3b8" metalness={0.8} /></mesh>
            </group>
          ))}
        </group>
      );

    case 'dna':
      return (
        <mesh>
          <torusKnotGeometry args={[0.7, 0.2, 160, 24, 2, 5]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      );

    case 'earth':
      return (
        <group>
          <mesh>
            <sphereGeometry args={[0.9, 48, 48]} />
            <meshStandardMaterial color="#22c55e" roughness={0.6} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.93, 24, 24]} />
            <meshStandardMaterial color="#ffffff" wireframe transparent opacity={0.5} />
          </mesh>
          <mesh position={[1.4, 0.5, 0]}>
            <sphereGeometry args={[0.18, 24, 24]} />
            <meshStandardMaterial color="#cbd5e1" />
          </mesh>
        </group>
      );

    case 'saturn':
      return (
        <group rotation={[0.4, 0, 0.3]}>
          <mesh>
            <sphereGeometry args={[0.75, 48, 48]} />
            <meshStandardMaterial {...mat} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.0, 1.6, 64]} />
            <meshStandardMaterial color="#c4b5fd" side={2} transparent opacity={0.85} />
          </mesh>
        </group>
      );

    case 'car':
      return (
        <group position={[0, -0.3, 0]}>
          <RoundedBox args={[2, 0.5, 0.95]} radius={0.12} position={[0, 0.45, 0]}>
            <meshStandardMaterial {...mat} />
          </RoundedBox>
          <RoundedBox args={[1.0, 0.45, 0.85]} radius={0.15} position={[-0.1, 0.9, 0]}>
            <meshStandardMaterial color="#e2e8f0" roughness={0.2} metalness={0.5} />
          </RoundedBox>
          {[[0.65, 0.5], [0.65, -0.5], [-0.65, 0.5], [-0.65, -0.5]].map(([x, z], i) => (
            <mesh key={i} position={[x, 0.25, z]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.28, 0.28, 0.16, 24]} />
              <meshStandardMaterial color="#0f172a" roughness={0.8} />
            </mesh>
          ))}
        </group>
      );

    case 'atom':
      return (
        <group>
          <mesh>
            <sphereGeometry args={[0.3, 32, 32]} />
            <meshStandardMaterial {...mat} emissive={color} emissiveIntensity={0.5} />
          </mesh>
          {[0, Math.PI / 3, -Math.PI / 3].map((rot, i) => (
            <group key={i} rotation={[Math.PI / 2.2, rot, 0]}>
              <mesh>
                <torusGeometry args={[1.1, 0.02, 16, 100]} />
                <meshStandardMaterial {...mat} />
              </mesh>
              <mesh position={[1.1, 0, 0]}>
                <sphereGeometry args={[0.12, 16, 16]} />
                <meshStandardMaterial color="#0f172a" />
              </mesh>
            </group>
          ))}
        </group>
      );

    default:
      return null;
  }
}

function Exhibit({ item, index, hovered, onHover }) {
  const ref = useRef();
  const angle = (index / collections.length) * Math.PI * 2;
  const radius = 5;
  const isHovered = hovered === index;

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * (isHovered ? 1.6 : 0.5);
    const s = isHovered ? 1.25 : 1;
    ref.current.scale.x += (s - ref.current.scale.x) * 0.1;
    ref.current.scale.y = ref.current.scale.z = ref.current.scale.x;
  });

  const goToCard = () => {
    const el = document.getElementById(item.id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <group
      position={[Math.sin(angle) * radius, 0, Math.cos(angle) * radius]}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(index);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        onHover(null);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        goToCard();
      }}
    >
      {/* socle */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[1.1, 1.25, 0.3, 48]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.32, 0]}>
        <cylinderGeometry args={[1.1, 1.1, 0.03, 48]} />
        <meshStandardMaterial color={item.hex} emissive={item.hex} emissiveIntensity={isHovered ? 0.8 : 0.2} />
      </mesh>

      {/* objet */}
      <Float speed={2} floatIntensity={0.5} rotationIntensity={0}>
        <group ref={ref} position={[0, 1.7, 0]}>
          <Shape type={item.shape} color={item.hex} />
        </group>
      </Float>

      {/* étiquette qui regarde toujours la caméra */}
      <Billboard position={[0, 3.3, 0]}>
        <Text fontSize={0.4} color={item.hex} anchorX="center" fontWeight="bold">
          {item.number}
        </Text>
        {isHovered && (
          <Text position={[0, -0.5, 0]} fontSize={0.22} color="#0f172a" anchorX="center" maxWidth={3}>
            {item.title}
          </Text>
        )}
      </Billboard>

      {isHovered && <pointLight position={[0, 3, 1.5]} intensity={20} color={item.hex} distance={8} />}
    </group>
  );
}

function CollectionsScene() {
  const [hovered, setHovered] = useState(null);

  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 8, 5]} intensity={1.5} />

      {/* sol circulaire */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <circleGeometry args={[8, 64]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.5} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0, 0]}>
        <ringGeometry args={[4.9, 5.1, 96]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>

      {collections.map((item, i) => (
        <Exhibit key={item.id} item={item} index={i} hovered={hovered} onHover={setHovered} />
      ))}

      <OrbitControls
        autoRotate={hovered === null}
        autoRotateSpeed={0.9}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 2.1}
      />
    </>
  );
}

/* ---------- PAGE ---------- */

function Collections() {
  return (
    <div className="collections-page">

      {/* HERO */}
      <section className="collections-hero">

        <div className="collections-hero-content">

          <span className="collections-eyebrow">
            <i className="bi bi-grid-3x3-gap"></i>
            LES UNIVERS DU MUSÉE
          </span>

          <h1>
            Six univers.
            <br />
            <span>Des milliers de possibilités.</span>
          </h1>

          <p>
            Chaque innovation raconte une histoire. Explorez nos collections
            et découvrez les inventions, les découvertes et les idées qui
            façonnent notre monde et dessinent celui de demain.
          </p>

          <a href="#collection-list" className="collections-hero-button">
            Explorer les collections
            <i className="bi bi-arrow-down"></i>
          </a>

          <div className="collections-hero-info">
            <span>
              <i className="bi bi-collection"></i>
              06 univers thématiques
            </span>

            <span>
              <i className="bi bi-hourglass-split"></i>
              40 années d'innovation
            </span>
          </div>

        </div>

        {/* SCÈNE 3D */}
        <div className="collections-hero-art collections-3d">
          <Canvas camera={{ position: [0, 4, 12], fov: 45 }} dpr={[1, 2]}>
            <CollectionsScene />
          </Canvas>
          <span className="collections-3d-hint">
            <i className="bi bi-hand-index"></i>
            Faites glisser pour tourner · cliquez sur un objet
          </span>
        </div>

      </section>

      {/* INTRODUCTION */}
      <section className="collections-intro">

        <div className="collections-intro-heading">
          <span className="collections-section-label">
            UN MUSÉE, SIX DIMENSIONS
          </span>

          <h2>
            Entrez dans les univers
            <br />
            <span>qui changent notre monde.</span>
          </h2>
        </div>

        <p>
          Des technologies qui nous connectent aux découvertes qui nous
          dépassent, chaque collection explore une facette de l'ingéniosité
          humaine. À vous de choisir votre prochaine exploration.
        </p>

      </section>

      {/* COLLECTIONS */}
      <section
        className="collections-list-section"
        id="collection-list"
      >

        <div className="collections-list-header">

          <div>
            <span className="collections-section-label">
              PARCOURS THÉMATIQUES
            </span>

            <h2>Les collections permanentes</h2>
          </div>

          <span className="collections-total">
            01 — 06
          </span>

        </div>

        <div className="collections-grid">

          {collections.map((collection) => (

            <article
              className={'collection-card ' + collection.color}
              id={collection.id}
              key={collection.id}
            >

              <div className="collection-card-top">

                <span className="collection-number">
                  {collection.number}
                </span>

                <span className="collection-card-period">
                  {collection.year}
                </span>

              </div>

              <div className="collection-icon">
                <i className={'bi ' + collection.icon}></i>
              </div>

              <span className="collection-category">
                {collection.category}
              </span>

              <h3>{collection.title}</h3>

              <p>{collection.description}</p>

              <div className="collection-tags">

                {collection.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}

              </div>

              <div className="collection-card-footer">

                <span>Explorer cet univers</span>

                <i className="bi bi-arrow-up-right"></i>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* LES DEUX ÉPOQUES */}
      <section className="collections-eras">

        <div className="collections-eras-heading">

          <span className="collections-section-label">
            NOTRE SIGNATURE
          </span>

          <h2>
            Entre mémoire
            <br />
            <span>et imagination.</span>
          </h2>

          <p>
            MUSEUM 2046 ne raconte pas seulement ce qui a existé.
            Il explore aussi ce qui pourrait exister.
          </p>

        </div>

        <div className="collections-era-cards">

          <article className="collections-era-card historical">

            <div className="era-card-icon">
              <i className="bi bi-clock-history"></i>
            </div>

            <span>2006 — 2026</span>

            <h3>Les archives du réel</h3>

            <p>
              Des inventions, des découvertes et des aventures humaines
              réellement documentées. Ici, chaque histoire s'appuie sur
              des faits historiques.
            </p>

            <div className="era-indicator">
              <span></span>
              HISTOIRE DOCUMENTÉE
            </div>

          </article>

          <article className="collections-era-card prospective">

            <div className="era-card-icon">
              <i className="bi bi-stars"></i>
            </div>

            <span>2027 — 2046</span>

            <h3>Le laboratoire du futur</h3>

            <p>
              Des scénarios prospectifs, des innovations imaginées et
              des futurs possibles. Ici, notre imagination ouvre
              de nouvelles perspectives.
            </p>

            <div className="era-indicator">
              <span></span>
              FUTURS IMAGINÉS
            </div>

          </article>

        </div>

      </section>

      {/* CTA */}
      <section className="collections-bottom-cta">

        <div className="collections-cta-decoration">
          <i className="bi bi-stars"></i>
        </div>

        <span className="collections-section-label">
          VOTRE EXPLORATION CONTINUE
        </span>

        <h2>
          L'histoire n'est pas terminée.
          <br />
          <span>Le futur vous attend.</span>
        </h2>

        <p>
          Continuez votre voyage à travers les grandes étapes de
          l'innovation humaine.
        </p>

        <Link to="/timeline" className="collections-cta-button">
          Revenir à la chronologie
          <i className="bi bi-arrow-right"></i>
        </Link>

      </section>

    </div>
  );
}

export default Collections;