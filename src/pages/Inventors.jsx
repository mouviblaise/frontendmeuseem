import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Sparkles } from '@react-three/drei';
import '../styles/inventors.css';
import '../styles/inventors-3d.css';

const inventors = [
  {
    name: 'Jennifer Doudna',
    role: 'Biochimiste',
    year: '2020',
    period: 'history',
    category: 'SCIENCES & VIVANT',
    icon: 'bi-dna',
    image: 'JD',
    shape: 'dna',
    hex: '#ec4899',
    title: 'Révolutionner la génétique',
    description:
      'Ses travaux sur CRISPR-Cas9, menés avec Emmanuelle Charpentier, ont contribué à transformer l’édition du génome.',
    achievement: 'Prix Nobel de chimie 2020',
    tags: ['Génétique', 'Biotechnologie'],
  },
  {
    name: 'Katalin Karikó',
    role: 'Biochimiste',
    year: '2023',
    period: 'history',
    category: 'SANTÉ & MÉDECINE',
    icon: 'bi-heart-pulse',
    image: 'KK',
    shape: 'syringe',
    hex: '#dc2626',
    title: 'Faire avancer les vaccins à ARN messager',
    description:
      'Ses recherches sur les modifications de l’ARN messager ont joué un rôle essentiel dans le développement des vaccins à ARNm.',
    achievement: 'Prix Nobel de médecine 2023',
    tags: ['ARN messager', 'Médecine'],
  },
  {
    name: 'Demis Hassabis',
    role: 'Chercheur en intelligence artificielle',
    year: '2024',
    period: 'history',
    category: 'INTELLIGENCE ARTIFICIELLE',
    icon: 'bi-cpu',
    image: 'DH',
    shape: 'ai',
    hex: '#2563eb',
    title: 'Comprendre les structures du vivant',
    description:
      'Avec son équipe, il a contribué au développement d’AlphaFold, un système d’intelligence artificielle capable de prédire les structures des protéines.',
    achievement: 'Prix Nobel de chimie 2024',
    tags: ['IA', 'Biologie'],
  },
  {
    name: 'Aïna Kérou',
    role: 'Ingénieure en bioénergie',
    year: '2032',
    period: 'future',
    category: 'ÉNERGIE & ENVIRONNEMENT',
    icon: 'bi-sun',
    image: 'AK',
    shape: 'sun',
    hex: '#16a34a',
    title: 'Transformer les déchets en énergie',
    description:
      'Dans ce scénario fictif, cette ingénieure imagine un système capable de transformer les déchets organiques des villes en énergie locale.',
    achievement: 'Personnage fictif — Projection 2032',
    tags: ['Énergie propre', 'Économie circulaire'],
  },
  {
    name: 'Noah Elian',
    role: 'Roboticien',
    year: '2038',
    period: 'future',
    category: 'ROBOTIQUE',
    icon: 'bi-robot',
    image: 'NE',
    shape: 'robot',
    hex: '#f97316',
    title: 'Créer des robots au service de l’humain',
    description:
      'Dans notre futur imaginé, il développe des robots capables d’assister les personnes âgées tout en respectant leur autonomie.',
    achievement: 'Personnage fictif — Projection 2038',
    tags: ['Robotique', 'Assistance'],
  },
  {
    name: 'Maya Solène',
    role: 'Architecte spatiale',
    year: '2046',
    period: 'future',
    category: 'ESPACE & EXPLORATION',
    icon: 'bi-stars',
    image: 'MS',
    shape: 'habitat',
    hex: '#06b6d4',
    title: 'Imaginer les habitats de demain',
    description:
      'Dans cette vision fictive de 2046, elle conçoit des habitats autonomes destinés aux futures missions humaines sur la Lune.',
    achievement: 'Personnage fictif — Projection 2046',
    tags: ['Espace', 'Habitat autonome'],
  },
];

/* ---------- OBJETS DE DOMAINE ---------- */

function FieldShape({ type, color }) {
  const mat = { color, roughness: 0.3, metalness: 0.25 };

  switch (type) {
    case 'dna':
      return (
        <mesh>
          <torusKnotGeometry args={[0.6, 0.17, 140, 20, 2, 5]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      );

    case 'syringe':
      return (
        <group rotation={[0, 0, Math.PI / 4]}>
          <mesh>
            <cylinderGeometry args={[0.18, 0.18, 1.1, 24]} />
            <meshStandardMaterial color="#e2e8f0" transparent opacity={0.8} />
          </mesh>
          <mesh position={[0, -0.2, 0]}>
            <cylinderGeometry args={[0.15, 0.15, 0.6, 24]} />
            <meshStandardMaterial {...mat} />
          </mesh>
          <mesh position={[0, 0.7, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.4, 12]} />
            <meshStandardMaterial color="#64748b" />
          </mesh>
          <mesh position={[0, 0.92, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.05, 24]} />
            <meshStandardMaterial color="#64748b" />
          </mesh>
          <mesh position={[0, -0.75, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.05, 0.4, 12]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.8} />
          </mesh>
        </group>
      );

    case 'ai':
      return (
        <group>
          <mesh>
            <icosahedronGeometry args={[0.8, 1]} />
            <meshStandardMaterial {...mat} wireframe />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.35, 0]} />
            <meshStandardMaterial {...mat} emissive={color} emissiveIntensity={0.5} />
          </mesh>
        </group>
      );

    case 'sun':
      return (
        <group>
          <mesh>
            <sphereGeometry args={[0.4, 32, 32]} />
            <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.8} />
          </mesh>
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * Math.PI) / 4;
            return (
              <mesh
                key={i}
                position={[Math.cos(a) * 0.72, Math.sin(a) * 0.72, 0]}
                rotation={[0, 0, a - Math.PI / 2]}
              >
                <coneGeometry args={[0.08, 0.3, 12]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
              </mesh>
            );
          })}
        </group>
      );

    case 'robot':
      return (
        <group>
          <RoundedBox args={[0.9, 0.75, 0.7]} radius={0.12} smoothness={4}>
            <meshStandardMaterial {...mat} />
          </RoundedBox>
          {[-0.2, 0.2].map((x) => (
            <mesh key={x} position={[x, 0.05, 0.36]}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial color="#f8fafc" emissive="#38bdf8" emissiveIntensity={0.9} />
            </mesh>
          ))}
          <mesh position={[0, 0.55, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.35, 8]} />
            <meshStandardMaterial color="#64748b" />
          </mesh>
          <mesh position={[0, 0.76, 0]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.8} />
          </mesh>
        </group>
      );

    case 'habitat':
      return (
        <group position={[0, -0.2, 0]}>
          <mesh>
            <sphereGeometry args={[0.8, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial {...mat} transparent opacity={0.75} />
          </mesh>
          <mesh position={[0, -0.04, 0]}>
            <cylinderGeometry args={[0.85, 0.85, 0.08, 32]} />
            <meshStandardMaterial color="#e2e8f0" />
          </mesh>
          <mesh position={[0, 0.2, 0]}>
            <boxGeometry args={[0.25, 0.3, 0.25]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        </group>
      );

    default:
      return null;
  }
}

/* ---------- BUSTE + OBJET QUI ORBITE ---------- */

function Bust({ accent, tone }) {
  const mannequin = { color: '#e2e8f0', roughness: 0.5, metalness: 0.05 };

  return (
    <group position={[0, -0.7, 0]}>
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[1.0, 1.1, 0.18, 48]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.6} />
      </mesh>
      <mesh position={[0, -0.39, 0]}>
        <cylinderGeometry args={[1.0, 1.0, 0.03, 48]} />
        <meshStandardMaterial color={tone} emissive={tone} emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0, -0.3, 0]} scale={[1, 0.85, 0.62]}>
        <sphereGeometry args={[0.85, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial {...mannequin} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.15, 0.18, 0.3, 24]} />
        <meshStandardMaterial {...mannequin} />
      </mesh>
      <mesh position={[0, 0.92, 0]} scale={[0.9, 1.1, 0.95]}>
        <sphereGeometry args={[0.42, 40, 40]} />
        <meshStandardMaterial {...mannequin} />
      </mesh>
      <mesh position={[0, 0.0, 0]} scale={[1.01, 0.86, 0.63]}>
        <torusGeometry args={[0.85, 0.012, 8, 80]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

function PortraitObjects({ shape, accent, tone }) {
  const bust = useRef();
  const orbit = useRef();
  const spin = useRef();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (bust.current) bust.current.rotation.y = Math.sin(t * 0.6) * 0.5;
    if (orbit.current) orbit.current.rotation.y += delta * 0.6;
    if (spin.current) spin.current.rotation.y += delta * 1.4;
  });

  return (
    <>
      <group ref={bust}>
        <Bust accent={accent} tone={tone} />
      </group>

      <group ref={orbit}>
        <group position={[1.75, 0.7, 0]}>
          <Float speed={2} floatIntensity={0.4} rotationIntensity={0}>
            <group ref={spin} scale={0.55}>
              <FieldShape type={shape} color={accent} />
            </group>
          </Float>
        </group>
      </group>
    </>
  );
}

function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '100px' }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function PortraitScene({ inventor }) {
  const [ref, visible] = useInView();
  const tone = inventor.period === 'history' ? '#2563eb' : '#7c3aed';

  return (
    <div className="inventor-3d" ref={ref}>
      <Canvas
        camera={{ position: [0, 0.3, 6], fov: 40 }}
        dpr={[1, 1.5]}
        frameloop={visible ? 'always' : 'never'}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 6, 5]} intensity={1.5} />
        <pointLight position={[-3, 1, 3]} intensity={8} color={inventor.hex} />
        <PortraitObjects shape={inventor.shape} accent={inventor.hex} tone={tone} />
      </Canvas>
    </div>
  );
}

/* ---------- AMPOULE (HERO) ---------- */

function IdeaBulb() {
  const group = useRef();
  const ring = useRef();
  const light = useRef();
  const colors = ['#2563eb', '#ec4899', '#16a34a', '#7c3aed', '#f97316', '#06b6d4'];

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (ring.current) ring.current.rotation.y += delta * 0.5;
    if (light.current) light.current.intensity = 14 + Math.sin(t * 2.5) * 4;
    if (group.current) {
      group.current.rotation.y +=
        (state.pointer.x * 0.5 - group.current.rotation.y) * 0.04;
      group.current.rotation.x +=
        (-state.pointer.y * 0.25 - group.current.rotation.x) * 0.04;
    }
  });

  return (
    <>
      <Float speed={1.6} floatIntensity={0.5} rotationIntensity={0}>
        <group ref={group}>
          {/* verre */}
          <mesh position={[0, 0.5, 0]}>
            <sphereGeometry args={[1.35, 48, 48]} />
            <meshStandardMaterial color="#fde68a" transparent opacity={0.35} roughness={0.1} />
          </mesh>
          <mesh position={[0, -0.75, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.75, 0.8, 32]} />
            <meshStandardMaterial color="#fde68a" transparent opacity={0.35} roughness={0.1} />
          </mesh>

          {/* filament */}
          <mesh position={[0, 0.55, 0]}>
            <sphereGeometry args={[0.28, 24, 24]} />
            <meshStandardMaterial color="#ffffff" emissive="#f59e0b" emissiveIntensity={1.2} />
          </mesh>
          <mesh position={[0, 0.0, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.9, 8]} />
            <meshStandardMaterial color="#94a3b8" />
          </mesh>
          <pointLight ref={light} position={[0, 0.55, 0]} intensity={14} color="#fbbf24" distance={9} />

          {/* culot */}
          {[-1.25, -1.5, -1.75].map((y) => (
            <mesh key={y} position={[0, y, 0]}>
              <cylinderGeometry args={[0.52, 0.5, 0.2, 32]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.3} />
            </mesh>
          ))}
          <mesh position={[0, -1.95, 0]}>
            <sphereGeometry args={[0.22, 16, 16]} />
            <meshStandardMaterial color="#475569" metalness={0.8} />
          </mesh>

          {/* idées en orbite */}
          <group ref={ring} position={[0, 0.5, 0]} rotation={[0.3, 0, 0.2]}>
            {colors.map((c, i) => {
              const a = (i / colors.length) * Math.PI * 2;
              return (
                <mesh key={c} position={[Math.cos(a) * 2.5, 0, Math.sin(a) * 2.5]}>
                  <sphereGeometry args={[0.16, 24, 24]} />
                  <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.6} />
                </mesh>
              );
            })}
          </group>
        </group>
      </Float>

      <Sparkles count={60} scale={[8, 8, 4]} size={4} speed={0.4} color="#f59e0b" />
    </>
  );
}

/* ---------- PAGE ---------- */

function Inventors() {
  return (
    <div className="inventors-page">

      {/* HERO */}
      <section className="inventors-hero">
        <div className="inventors-hero-glow"></div>

        <div className="inventors-hero-3d" aria-hidden="true">
          <Canvas camera={{ position: [0, 0, 9], fov: 45 }} dpr={[1, 2]}>
            <ambientLight intensity={1.2} />
            <directionalLight position={[4, 6, 5]} intensity={1.3} />
            <IdeaBulb />
          </Canvas>
        </div>

        <div className="container inventors-hero-content">
          <span className="inventors-eyebrow">
            <i className="bi bi-person-workspace"></i>
            GALERIE DES VISIONNAIRES
          </span>

          <h1>
            Derrière chaque <span>révolution</span>, une idée.
          </h1>

          <p>
            Ils ont osé imaginer l’impossible. Découvrez les femmes et les
            hommes qui transforment notre monde, et ceux qui pourraient
            façonner celui de demain.
          </p>

          <div className="inventors-hero-stats">
            <div>
              <strong>2006</strong>
              <span>Premières archives</span>
            </div>

            <div className="inventors-stat-line"></div>

            <div>
              <strong>2046</strong>
              <span>Futurs possibles</span>
            </div>

            <div className="inventors-stat-line"></div>

            <div>
              <strong>∞</strong>
              <span>Idées à découvrir</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="inventors-intro container">
        <div>
          <span className="section-label">LES ESPRITS QUI CHANGENT LE MONDE</span>
          <h2>
            L’innovation commence <span>par une personne.</span>
          </h2>
        </div>

        <p>
          Chercheurs, ingénieurs, inventeurs ou rêveurs : chaque grande
          transformation naît d'une question, d'une expérience ou d'une
          intuition. Cette galerie célèbre leur imagination.
        </p>
      </section>

      {/* GALERIE */}
      <section className="inventors-gallery container">
        <div className="inventors-gallery-heading">
          <div>
            <span className="section-label">COLLECTION PERMANENTE</span>
            <h2>Les visages de l'innovation</h2>
          </div>

          <span className="inventors-count">
            {inventors.length} PORTRAITS
          </span>
        </div>

        <div className="inventors-grid">
          {inventors.map((inventor, index) => (
            <article
              className={`inventor-card ${inventor.period}`}
              key={inventor.name}
              style={{ '--card-index': index }}
            >
              <div className="inventor-card-top">
                <span className="inventor-category">
                  {inventor.category}
                </span>

                <span className="inventor-year">
                  {inventor.year}
                </span>
              </div>

              <div className="inventor-portrait">
                <PortraitScene inventor={inventor} />

                <span className="inventor-3d-badge">{inventor.image}</span>
              </div>

              <div className="inventor-card-content">
                <span className="inventor-role">{inventor.role}</span>

                <h3>{inventor.name}</h3>

                <h4>{inventor.title}</h4>

                <p>{inventor.description}</p>

                <div className="inventor-tags">
                  {inventor.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="inventor-achievement">
                  <i className="bi bi-award"></i>
                  <span>{inventor.achievement}</span>
                </div>
              </div>

              <div className="inventor-card-footer">
                <span>
                  {inventor.period === 'history'
                    ? 'ARCHIVES HISTORIQUES'
                    : 'FUTUR IMAGINÉ'}
                </span>

                <i className="bi bi-arrow-up-right"></i>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NOTE HISTORIQUE */}
      <section className="inventors-note container">
        <div className="inventors-note-icon">
          <i className="bi bi-info-circle"></i>
        </div>

        <div>
          <h3>Histoire réelle ou futur imaginé ?</h3>

          <p>
            Les personnalités présentées dans les archives 2006–2026 sont
            réelles. Les personnages de la période 2027–2046 sont fictifs :
            ils illustrent des scénarios possibles et ne représentent pas
            des événements historiques.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="inventors-cta container">
        <span className="section-label">POURSUIVEZ L'EXPLORATION</span>

        <h2>
          Une invention mérite <span>une histoire.</span>
        </h2>

        <p>
          Découvrez les grandes innovations qui ont façonné ces quarante
          années.
        </p>

        <Link to="/timeline" className="inventors-cta-button">
          Explorer la chronologie
          <i className="bi bi-arrow-right"></i>
        </Link>
      </section>

    </div>
  );
}

export default Inventors;