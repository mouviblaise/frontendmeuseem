import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Sparkles, Billboard, Text } from '@react-three/drei';
import '../styles/timeline.css';
import '../styles/timeline-3d.css';

const events = [
  {
    year: 2007,
    title: "L'iPhone transforme le téléphone",
    category: 'Numérique',
    icon: 'bi-phone',
    shape: 'phone',
    type: 'history',
    description:
      "Le lancement du premier iPhone marque un tournant dans l'histoire du téléphone mobile et transforme progressivement nos usages numériques.",
  },
  {
    year: 2009,
    title: 'La naissance du Bitcoin',
    category: 'Finance & numérique',
    icon: 'bi-currency-bitcoin',
    shape: 'coin',
    type: 'history',
    description:
      "Le réseau Bitcoin entre en fonctionnement et ouvre une nouvelle voie dans l'histoire des monnaies numériques décentralisées.",
  },
  {
    year: 2012,
    title: 'CRISPR révolutionne la génétique',
    category: 'Santé & vivant',
    icon: 'bi-dna',
    shape: 'dna',
    type: 'history',
    description:
      "Les travaux sur CRISPR-Cas9 ouvrent de nouvelles perspectives pour modifier l'ADN avec précision.",
  },
  {
    year: 2015,
    title: 'Les ondes gravitationnelles détectées',
    category: 'Espace & sciences',
    icon: 'bi-stars',
    shape: 'waves',
    type: 'history',
    description:
      "La collaboration LIGO réalise la première détection directe d'ondes gravitationnelles.",
  },
  {
    year: 2019,
    title: 'Le premier trou noir photographié',
    category: 'Espace & sciences',
    icon: 'bi-circle',
    shape: 'blackhole',
    type: 'history',
    description:
      "L'Event Horizon Telescope dévoile la première image de l'ombre d'un trou noir.",
  },
  {
    year: 2022,
    title: 'Le télescope James-Webb dévoile ses images',
    category: 'Espace & sciences',
    icon: 'bi-telescope',
    shape: 'telescope',
    type: 'history',
    description:
      "Le télescope spatial James-Webb présente ses premières images scientifiques.",
  },
  {
    year: 2022,
    title: "L'intelligence artificielle conversationnelle",
    category: 'Intelligence artificielle',
    icon: 'bi-robot',
    shape: 'ai',
    type: 'history',
    description:
      "Le lancement public de ChatGPT popularise les intelligences artificielles conversationnelles auprès du grand public.",
  },
  {
    year: 2030,
    title: 'Les villes à énergie positive',
    category: 'Planète & énergie',
    icon: 'bi-buildings',
    shape: 'city',
    type: 'future',
    description:
      "Et si les villes produisaient davantage d'énergie qu'elles n'en consomment grâce aux bâtiments intelligents et aux réseaux énergétiques autonomes ?",
  },
  {
    year: 2035,
    title: 'La médecine prédictive personnalisée',
    category: 'Santé & vivant',
    icon: 'bi-heart-pulse',
    shape: 'medical',
    type: 'future',
    description:
      "Un scénario imagine des traitements personnalisés capables d'anticiper certains risques grâce à l'analyse de données biologiques.",
  },
  {
    year: 2040,
    title: 'Les transports autonomes interconnectés',
    category: 'Mobilité',
    icon: 'bi-car-front',
    shape: 'car',
    type: 'future',
    description:
      "Dans ce futur possible, les transports communiquent entre eux pour fluidifier les déplacements et réduire les accidents.",
  },
  {
    year: 2046,
    title: 'Une nouvelle relation entre humains et machines',
    category: 'Intelligence artificielle',
    icon: 'bi-cpu',
    shape: 'chip',
    type: 'future',
    description:
      "Une projection imagine des assistants intelligents intégrés à notre quotidien, capables de collaborer avec les humains.",
  },
];

const TYPE_COLORS = { history: '#2563eb', future: '#7c3aed' };

/* ---------- OBJETS 3D ---------- */

function Shape({ type, color }) {
  const mat = { color, roughness: 0.3, metalness: 0.25 };

  switch (type) {
    case 'phone':
      return (
        <group rotation={[0, 0.4, 0]}>
          <RoundedBox args={[1.0, 2.0, 0.12]} radius={0.12} smoothness={4}>
            <meshStandardMaterial color="#1e293b" roughness={0.2} metalness={0.6} />
          </RoundedBox>
          <mesh position={[0, 0, 0.07]}>
            <planeGeometry args={[0.86, 1.82]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
          </mesh>
        </group>
      );

    case 'coin':
      return (
        <group rotation={[Math.PI / 2.3, 0, 0]}>
          <mesh>
            <cylinderGeometry args={[0.95, 0.95, 0.14, 48]} />
            <meshStandardMaterial color="#f5b301" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.08, 0]}>
            <torusGeometry args={[0.75, 0.04, 12, 64]} />
            <meshStandardMaterial color="#fde68a" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.09, 0]}>
            <cylinderGeometry args={[0.35, 0.35, 0.04, 6]} />
            <meshStandardMaterial color="#fde68a" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      );

    case 'dna':
      return (
        <mesh>
          <torusKnotGeometry args={[0.7, 0.2, 160, 24, 2, 5]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      );

    case 'waves':
      return (
        <group rotation={[Math.PI / 2.5, 0, 0]}>
          {[0.4, 0.8, 1.2, 1.6].map((r) => (
            <mesh key={r}>
              <torusGeometry args={[r, 0.04, 16, 80]} />
              <meshStandardMaterial {...mat} />
            </mesh>
          ))}
          <mesh>
            <sphereGeometry args={[0.18, 24, 24]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
        </group>
      );

    case 'blackhole':
      return (
        <group rotation={[Math.PI / 2.6, 0, 0.3]}>
          <mesh>
            <sphereGeometry args={[0.55, 32, 32]} />
            <meshStandardMaterial color="#020617" roughness={0.9} />
          </mesh>
          <mesh>
            <ringGeometry args={[0.75, 1.6, 64]} />
            <meshStandardMaterial
              color="#f97316"
              emissive="#f97316"
              emissiveIntensity={0.9}
              side={2}
              transparent
              opacity={0.9}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[0.7, 0.03, 12, 64]} />
            <meshStandardMaterial color="#fde68a" emissive="#fde68a" emissiveIntensity={1} />
          </mesh>
        </group>
      );

    case 'telescope': {
      const hexes = [[0, 0]];
      for (let i = 0; i < 6; i += 1) {
        const a = (i * Math.PI) / 3;
        hexes.push([Math.cos(a) * 0.55, Math.sin(a) * 0.55]);
      }
      return (
        <group rotation={[-0.3, 0.4, 0]}>
          {hexes.map(([x, y], i) => (
            <mesh key={i} position={[x, y + 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.31, 0.31, 0.06, 6]} />
              <meshStandardMaterial color="#f5c542" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}
          <mesh position={[0, -0.9, -0.2]} rotation={[0.2, 0, 0]}>
            <boxGeometry args={[2.2, 0.03, 1.4]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.5} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.3, -0.1]}>
            <cylinderGeometry args={[0.05, 0.05, 1, 12]} />
            <meshStandardMaterial color="#64748b" />
          </mesh>
        </group>
      );
    }

    case 'ai':
      return (
        <group>
          <mesh>
            <icosahedronGeometry args={[0.95, 1]} />
            <meshStandardMaterial {...mat} wireframe />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.45, 0]} />
            <meshStandardMaterial {...mat} emissive={color} emissiveIntensity={0.5} />
          </mesh>
        </group>
      );

    case 'city':
      return (
        <group position={[0, -0.6, 0]}>
          {[
            [-0.9, 0.7, 0, 0.6, 1.4],
            [-0.2, 1.1, 0.2, 0.7, 2.2],
            [0.6, 0.9, -0.1, 0.6, 1.8],
            [1.2, 0.5, 0.2, 0.5, 1.0],
            [0.2, 0.4, -0.7, 0.8, 0.8],
          ].map(([x, y, z, w, h], i) => (
            <mesh key={i} position={[x, y, z]}>
              <boxGeometry args={[w, h, w]} />
              <meshStandardMaterial {...mat} />
            </mesh>
          ))}
          <mesh position={[0.2, 2.5, 0]}>
            <sphereGeometry args={[0.25, 24, 24]} />
            <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.9} />
          </mesh>
        </group>
      );

    case 'medical':
      return (
        <group>
          <RoundedBox args={[1.5, 0.5, 0.35]} radius={0.1} smoothness={4}>
            <meshStandardMaterial {...mat} />
          </RoundedBox>
          <RoundedBox args={[0.5, 1.5, 0.35]} radius={0.1} smoothness={4}>
            <meshStandardMaterial {...mat} />
          </RoundedBox>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.15, 0.03, 12, 80]} />
            <meshStandardMaterial color="#e2e8f0" emissive={color} emissiveIntensity={0.4} />
          </mesh>
        </group>
      );

    case 'car':
      return (
        <group position={[0, -0.4, 0]}>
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

    default:
      return null;
  }
}

/* ---------- MINI-SCÈNE (créée seulement quand la carte est visible) ---------- */

function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '200px' }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function SpinningShape({ shape, color }) {
  const ref = useRef();

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.7;
    ref.current.rotation.x +=
      (state.pointer.y * 0.4 - ref.current.rotation.x) * 0.05;
  });

  return (
    <Float speed={2} floatIntensity={0.4} rotationIntensity={0}>
      <group ref={ref}>
        <Shape type={shape} color={color} />
      </group>
    </Float>
  );
}

function MiniScene({ shape, color }) {
  const [ref, visible] = useInView();

  return (
    <div className="mini-3d" ref={ref}>
      {visible && (
        <Canvas camera={{ position: [0, 0.4, 5.4], fov: 40 }} dpr={[1, 1.5]}>
          <ambientLight intensity={1.2} />
          <directionalLight position={[4, 6, 5]} intensity={1.5} />
          <pointLight position={[-3, -1, 3]} intensity={8} color={color} />
          <SpinningShape shape={shape} color={color} />
        </Canvas>
      )}
    </div>
  );
}

/* ---------- NOYAU DU TEMPS (HERO) ---------- */

function TimeRing({ radius, tilt, speed, color, label }) {
  const ref = useRef();

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * speed;
  });

  return (
    <group rotation={tilt}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.015, 12, 160]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
      </mesh>

      <group ref={ref}>
        <group position={[radius, 0, 0]}>
          <mesh>
            <sphereGeometry args={[0.16, 24, 24]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.7} />
          </mesh>
          <Billboard position={[0, 0.5, 0]}>
            <Text fontSize={0.36} color={color} anchorX="center" anchorY="middle">
              {label}
            </Text>
          </Billboard>
        </group>
      </group>
    </group>
  );
}

function TimeCore() {
  const group = useRef();
  const core = useRef();

  useFrame((state, delta) => {
    if (core.current) core.current.rotation.y += delta * 0.4;
    if (group.current) {
      group.current.rotation.y +=
        (state.pointer.x * 0.5 - group.current.rotation.y) * 0.04;
      group.current.rotation.x +=
        (-state.pointer.y * 0.3 - group.current.rotation.x) * 0.04;
    }
  });

  return (
    <>
      <Float speed={1.5} floatIntensity={0.4} rotationIntensity={0}>
        <group ref={group}>
          <group ref={core}>
            <mesh>
              <sphereGeometry args={[0.7, 48, 48]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#38bdf8"
                emissiveIntensity={0.7}
                roughness={0.2}
              />
            </mesh>
            <mesh>
              <icosahedronGeometry args={[1.0, 1]} />
              <meshStandardMaterial color="#2563eb" wireframe transparent opacity={0.55} />
            </mesh>
          </group>

          <TimeRing radius={1.8} tilt={[0.3, 0, 0.2]} speed={0.6} color="#2563eb" label="2006" />
          <TimeRing radius={2.6} tilt={[-0.5, 0, 0.5]} speed={-0.45} color="#ec4899" label="2026" />
          <TimeRing radius={3.4} tilt={[0.9, 0, -0.3]} speed={0.35} color="#7c3aed" label="2046" />
        </group>
      </Float>

      <Sparkles count={70} scale={[10, 8, 5]} size={3} speed={0.3} color="#94a3b8" />
    </>
  );
}

/* ---------- PAGE ---------- */

function Timeline() {
  const [period, setPeriod] = useState('all');

  const filteredEvents = events.filter(function (event) {
    if (period === 'history') {
      return event.type === 'history';
    }

    if (period === 'future') {
      return event.type === 'future';
    }

    return true;
  });

  return (
    <div className="timeline-page">

      {/* HERO */}
      <section className="timeline-hero">
        <div className="timeline-hero-content">

          <span className="timeline-eyebrow">
            <i className="bi bi-hourglass-split"></i>
            EXPLORATION TEMPORELLE
          </span>

          <h1>
            40 ans qui ont
            <br />
            <span>changé le monde.</span>
          </h1>

          <p>
            Des inventions qui ont marqué notre histoire aux innovations
            qui pourraient transformer notre avenir, explorez quatre
            décennies d'imagination humaine.
          </p>

          <div className="timeline-hero-stats">
            <div>
              <strong>2006</strong>
              <span>Le début du voyage</span>
            </div>

            <div>
              <strong>2046</strong>
              <span>Notre horizon</span>
            </div>

            <div>
              <strong>40</strong>
              <span>Années d'innovation</span>
            </div>
          </div>

        </div>

        {/* SCÈNE 3D */}
        <div className="timeline-visual timeline-3d">
          <Canvas camera={{ position: [0, 0, 10], fov: 45 }} dpr={[1, 2]}>
            <ambientLight intensity={1.2} />
            <directionalLight position={[4, 6, 5]} intensity={1.4} />
            <pointLight position={[-4, -2, 3]} intensity={10} color="#ec4899" />
            <TimeCore />
          </Canvas>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="timeline-intro">

        <div>
          <span className="section-label">LES ARCHIVES DU TEMPS</span>
          <h2>Une histoire. Deux perspectives.</h2>
        </div>

        <p>
          Nous séparons les innovations réellement documentées des
          scénarios imaginés pour demain. L'histoire mérite des faits.
          Le futur mérite notre imagination.
        </p>

      </section>

      {/* EXPLORATEUR */}
      <section className="timeline-explorer">

        <div className="timeline-controls">

          <button
            className={period === 'all' ? 'active' : ''}
            onClick={() => setPeriod('all')}
          >
            Tout explorer
          </button>

          <button
            className={period === 'history' ? 'active' : ''}
            onClick={() => setPeriod('history')}
          >
            <i className="bi bi-clock-history"></i>
            2006 — 2026 · Histoire
          </button>

          <button
            className={period === 'future' ? 'active' : ''}
            onClick={() => setPeriod('future')}
          >
            <i className="bi bi-stars"></i>
            2027 — 2046 · Futurs possibles
          </button>

        </div>

        {/* FRISE CHRONOLOGIQUE */}
        <div className="timeline-track">

          {filteredEvents.map(function (event) {
            return (
              <article
                className={'timeline-event ' + event.type}
                key={event.year + '-' + event.title}
              >

                <div className="timeline-marker">
                  <span></span>
                </div>

                <div className="timeline-card">

                  <div className="timeline-card-top">

                    <span className="timeline-year">
                      {event.year}
                    </span>

                    <span className={'event-status ' + event.type}>
                      {event.type === 'history'
                        ? 'FAIT HISTORIQUE'
                        : 'FUTUR IMAGINÉ'}
                    </span>

                  </div>

                  <div className="timeline-card-3d">
                    <MiniScene shape={event.shape} color={TYPE_COLORS[event.type]} />
                  </div>

                  <span className="timeline-category">
                    {event.category}
                  </span>

                  <h3>{event.title}</h3>

                  <p>{event.description}</p>

                  <div className="timeline-card-footer">

                    <span>
                      {event.type === 'history'
                        ? 'Archives historiques'
                        : 'Scénario prospectif'}
                    </span>

                    <i className="bi bi-arrow-up-right"></i>

                  </div>

                </div>

              </article>
            );
          })}

        </div>

        {filteredEvents.length === 0 && (
          <p className="timeline-empty">
            Aucun événement à afficher pour cette période.
          </p>
        )}

      </section>

      {/* CONCLUSION */}
      <section className="timeline-conclusion">

        <span className="section-label">LE TEMPS CONTINUE</span>

        <h2>
          Le prochain grand tournant
          <br />
          <span>n'a peut-être pas encore eu lieu.</span>
        </h2>

        <p>
          Les idées d'aujourd'hui peuvent devenir les innovations de demain.
          À vous d'imaginer la suite de l'histoire.
        </p>

        <Link to="/collections" className="timeline-cta">
          Découvrir les collections
          <i className="bi bi-arrow-right"></i>
        </Link>

      </section>

    </div>
  );
}

export default Timeline;