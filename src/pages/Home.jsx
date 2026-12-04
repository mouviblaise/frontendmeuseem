import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Sparkles } from '@react-three/drei';
import '../styles/home.css';
import '../styles/home-3d.css';

/* ==================================
   OBJETS 3D
================================== */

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

    case 'rocket':
      return (
        <group rotation={[0, 0, -0.3]}>
          <mesh>
            <cylinderGeometry args={[0.35, 0.35, 1.6, 32]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.3} />
          </mesh>
          <mesh position={[0, 1.2, 0]}>
            <coneGeometry args={[0.35, 0.8, 32]} />
            <meshStandardMaterial {...mat} />
          </mesh>
          <mesh position={[0.45, -0.6, 0]} rotation={[0, 0, -0.5]}>
            <boxGeometry args={[0.5, 0.6, 0.08]} />
            <meshStandardMaterial {...mat} />
          </mesh>
          <mesh position={[-0.45, -0.6, 0]} rotation={[0, 0, 0.5]}>
            <boxGeometry args={[0.5, 0.6, 0.08]} />
            <meshStandardMaterial {...mat} />
          </mesh>
          <mesh position={[0, -1.1, 0]}>
            <coneGeometry args={[0.25, 0.6, 24]} />
            <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.8} />
          </mesh>
        </group>
      );

    case 'hourglass':
      return (
        <group>
          <mesh position={[0, 0.5, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.65, 1, 32, 1, true]} />
            <meshStandardMaterial color="#bfdbfe" transparent opacity={0.45} side={2} />
          </mesh>
          <mesh position={[0, -0.5, 0]}>
            <coneGeometry args={[0.65, 1, 32, 1, true]} />
            <meshStandardMaterial color="#bfdbfe" transparent opacity={0.45} side={2} />
          </mesh>
          <mesh position={[0, -0.75, 0]}>
            <coneGeometry args={[0.45, 0.5, 32]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.5, 8]} />
            <meshStandardMaterial color="#f59e0b" />
          </mesh>
          {[1.05, -1.05].map((y) => (
            <mesh key={y} position={[0, y, 0]}>
              <cylinderGeometry args={[0.8, 0.8, 0.1, 32]} />
              <meshStandardMaterial {...mat} />
            </mesh>
          ))}
        </group>
      );

    default:
      return null;
  }
}

/* ---------- MINI-SCÈNE (cartes) ---------- */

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
      <Canvas
        camera={{ position: [0, 0.3, 5.2], fov: 40 }}
        dpr={[1, 1.5]}
        frameloop={visible ? 'always' : 'never'}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 6, 5]} intensity={1.5} />
        <pointLight position={[-3, -1, 3]} intensity={8} color={color} />
        <SpinningShape shape={shape} color={color} />
      </Canvas>
    </div>
  );
}

/* ---------- PLANÈTE (HERO) ---------- */

function Orbit({ radius, tilt, speed, color }) {
  const ring = useRef();

  useFrame((_, delta) => {
    if (ring.current) ring.current.rotation.z += delta * speed;
  });

  return (
    <group rotation={[tilt[0], tilt[1], 0]}>
      <mesh>
        <torusGeometry args={[radius, 0.012, 12, 160]} />
        <meshStandardMaterial color="#94a3b8" transparent opacity={0.6} />
      </mesh>
      <group ref={ring}>
        <mesh position={[radius, 0, 0]}>
          <sphereGeometry args={[0.14, 24, 24]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
        </mesh>
      </group>
    </group>
  );
}

function HeroPlanet() {
  const group = useRef();
  const planet = useRef();

  useFrame((state, delta) => {
    if (planet.current) planet.current.rotation.y += delta * 0.15;
    if (group.current) {
      group.current.rotation.y +=
        (state.pointer.x * 0.5 - group.current.rotation.y) * 0.04;
      group.current.rotation.x +=
        (-state.pointer.y * 0.3 - group.current.rotation.x) * 0.04;
    }
  });

  return (
    <>
      <Float speed={1.5} floatIntensity={0.5} rotationIntensity={0}>
        <group ref={group}>
          <group ref={planet}>
            <mesh>
              <sphereGeometry args={[1.6, 64, 64]} />
              <meshStandardMaterial color="#3b82f6" roughness={0.45} metalness={0.1} />
            </mesh>
            <mesh>
              <icosahedronGeometry args={[1.64, 3]} />
              <meshStandardMaterial color="#ffffff" wireframe transparent opacity={0.22} />
            </mesh>
          </group>

          <mesh>
            <sphereGeometry args={[1.85, 48, 48]} />
            <meshStandardMaterial color="#93c5fd" transparent opacity={0.14} side={1} />
          </mesh>

          <Orbit radius={2.6} tilt={[1.2, 0.3]} speed={0.6} color="#2563eb" />
          <Orbit radius={3.2} tilt={[0.8, -0.5]} speed={-0.4} color="#ec4899" />
          <Orbit radius={3.8} tilt={[1.5, 0.9]} speed={0.3} color="#f97316" />
        </group>
      </Float>

      <Sparkles count={70} scale={[10, 8, 5]} size={3} speed={0.3} color="#94a3b8" />
    </>
  );
}

/* ==================================
   PAGE
================================== */

function Home() {
  return (
    <div className="museum-home">

      {/* HERO */}
      <section className="home-hero">

        <div className="hero-background-grid"></div>
        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>

        <div className="container hero-container">
          <div className="row align-items-center">

            {/* TEXTE PRINCIPAL */}
            <div className="col-lg-6 hero-content">

              <div className="hero-badge">
                <span className="hero-status-dot"></span>
                <span>EXPÉDITION TEMPORELLE</span>
                <span className="hero-badge-year">2006 — 2046</span>
              </div>

              <h1 className="hero-title">
                Le futur a
                <br />
                une histoire<span>.</span>
              </h1>

              <p className="hero-description">
                Quarante années d'inventions, de découvertes
                et d'idées audacieuses.
                <br />
                Explorez les grandes innovations qui ont
                transformé notre monde et imaginez celles
                qui pourraient façonner demain.
              </p>

              <div className="hero-buttons">
                <Link to="/timeline" className="hero-primary-btn">
                  Commencer la visite
                  <i className="bi bi-arrow-right"></i>
                </Link>

                <Link to="/collections" className="hero-secondary-btn">
                  <i className="bi bi-grid"></i>
                  Explorer les collections
                </Link>
              </div>

              {/* STATISTIQUES */}
              <div className="hero-statistics">
                <div className="hero-stat">
                  <h3>40<span> ans</span></h3>
                  <p>D'histoire et de prospective</p>
                </div>

                <div className="hero-stat">
                  <h3>2006<span>—2046</span></h3>
                  <p>Une traversée du temps</p>
                </div>

                <div className="hero-stat">
                  <h3>∞</h3>
                  <p>Possibilités à explorer</p>
                </div>
              </div>

            </div>

            {/* SCÈNE 3D */}
            <div className="col-lg-6 hero-visual">
              <div className="universe-scene universe-3d">

                <div className="universe-3d-canvas">
                  <Canvas camera={{ position: [0, 0, 9], fov: 45 }} dpr={[1, 2]}>
                    <ambientLight intensity={1.2} />
                    <directionalLight position={[5, 6, 6]} intensity={1.6} />
                    <pointLight position={[-5, -2, 3]} intensity={12} color="#ec4899" />
                    <HeroPlanet />
                  </Canvas>
                </div>

                <div className="floating-information info-top">
                  <i className="bi bi-cpu"></i>
                  <div>
                    <span>INNOVATION</span>
                    <strong>EN MOUVEMENT</strong>
                  </div>
                </div>

                <div className="floating-information info-bottom">
                  <i className="bi bi-stars"></i>
                  <div>
                    <span>HORIZON</span>
                    <strong>2046</strong>
                  </div>
                </div>

                <div className="universe-caption">
                  FIG. 01 — EXPLORER LES FUTURS POSSIBLES
                </div>

              </div>
            </div>

          </div>
        </div>

        <div className="hero-scroll">
          <span>DÉCOUVRIR LE MUSÉE</span>
          <i className="bi bi-arrow-down"></i>
        </div>

      </section>

      {/* INTRODUCTION */}
      <section className="home-introduction">
        <div className="container">

          <div className="row align-items-end">
            <div className="col-lg-7">
              <span className="section-label">
                BIENVENUE DANS MUSEUM 2046
              </span>

              <h2 className="section-title">
                Quarante ans pour comprendre
                <span> le monde de demain.</span>
              </h2>
            </div>

            <div className="col-lg-5">
              <p className="section-description">
                Une invention peut changer une vie.
                Une découverte peut transformer une société.
                Une idée peut ouvrir un nouveau chapitre
                de l'histoire humaine.
                MUSEUM 2046 vous invite à explorer ces
                transformations.
              </p>
            </div>
          </div>

          <div className="introduction-cards">

            <article className="intro-card">
              <div className="intro-card-number">01</div>
              <div className="intro-card-icon">
                <i className="bi bi-hourglass-split"></i>
              </div>
              <h3>Se souvenir</h3>
              <p>
                Redécouvrir les inventions, les découvertes
                et les événements qui ont réellement marqué
                la période 2006–2026.
              </p>
            </article>

            <article className="intro-card">
              <div className="intro-card-number">02</div>
              <div className="intro-card-icon">
                <i className="bi bi-lightbulb"></i>
              </div>
              <h3>S'émerveiller</h3>
              <p>
                Mettre en lumière les inventeurs,
                les chercheurs, les collectifs et les
                aventures humaines derrière les innovations.
              </p>
            </article>

            <article className="intro-card">
              <div className="intro-card-number">03</div>
              <div className="intro-card-icon">
                <i className="bi bi-telescope"></i>
              </div>
              <h3>Imaginer demain</h3>
              <p>
                Explorer des scénarios fictifs et
                des futurs possibles entre 2027 et 2046.
              </p>
            </article>

          </div>

        </div>
      </section>

      {/* DEUX ÉPOQUES */}
      <section className="home-eras">
        <div className="container">

          <div className="text-center eras-heading">
            <span className="section-label">
              UN VOYAGE À TRAVERS LE TEMPS
            </span>

            <h2 className="section-title">
              Deux époques.
              <span> Une seule aventure.</span>
            </h2>

            <p>
              Distinguer les traces du passé des visions
              que nous imaginons pour l'avenir.
            </p>
          </div>

          <div className="row g-4">

            {/* HISTOIRE */}
            <div className="col-lg-6">
              <article className="era-card era-history">

                <div className="era-top">
                  <span className="era-tag">
                    <i className="bi bi-clock-history"></i>
                    ARCHIVES HISTORIQUES
                  </span>
                  <span className="era-period">2006 — 2026</span>
                </div>

                <div className="era-3d">
                  <MiniScene shape="hourglass" color="#2563eb" />
                </div>

                <h3>Le monde qui a existé.</h3>

                <p>
                  Des innovations documentées, des
                  découvertes scientifiques et des
                  transformations technologiques qui
                  ont façonné notre époque.
                </p>

                <Link to="/timeline">
                  Explorer les archives
                  <i className="bi bi-arrow-right"></i>
                </Link>

              </article>
            </div>

            {/* FUTUR */}
            <div className="col-lg-6">
              <article className="era-card era-future">

                <div className="era-top">
                  <span className="era-tag">
                    <i className="bi bi-stars"></i>
                    LABORATOIRE PROSPECTIF
                  </span>
                  <span className="era-period">2027 — 2046</span>
                </div>

                <div className="era-3d">
                  <MiniScene shape="rocket" color="#7c3aed" />
                </div>

                <h3>Le monde que nous imaginons.</h3>

                <p>
                  Des inventions fictives, des scénarios
                  prospectifs et des idées audacieuses
                  pour questionner les futurs possibles.
                </p>

                <Link to="/expositions">
                  Explorer les futurs
                  <i className="bi bi-arrow-right"></i>
                </Link>

              </article>
            </div>

          </div>

        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="home-collections">
        <div className="container">

          <div className="collections-heading">
            <div>
              <span className="section-label">
                LES UNIVERS DU MUSÉE
              </span>

              <h2 className="section-title">
                Explorez nos <span>collections.</span>
              </h2>
            </div>

            <Link to="/collections" className="all-collections">
              Toutes les collections
              <i className="bi bi-arrow-up-right"></i>
            </Link>
          </div>

          <div className="row g-4">

            <div className="col-md-6 col-lg-3">
              <Link to="/collections" className="home-collection-card">
                <div className="home-card-3d">
                  <MiniScene shape="chip" color="#2563eb" />
                </div>
                <h3>Numérique</h3>
                <p>
                  Intelligence artificielle,
                  informatique et technologies.
                </p>
                <span>Explorer <i className="bi bi-arrow-right"></i></span>
              </Link>
            </div>

            <div className="col-md-6 col-lg-3">
              <Link to="/collections" className="home-collection-card">
                <div className="home-card-3d">
                  <MiniScene shape="dna" color="#ec4899" />
                </div>
                <h3>Santé & vivant</h3>
                <p>
                  Médecine, biotechnologies
                  et découvertes scientifiques.
                </p>
                <span>Explorer <i className="bi bi-arrow-right"></i></span>
              </Link>
            </div>

            <div className="col-md-6 col-lg-3">
              <Link to="/collections" className="home-collection-card">
                <div className="home-card-3d">
                  <MiniScene shape="earth" color="#16a34a" />
                </div>
                <h3>Planète</h3>
                <p>
                  Énergie, climat, environnement
                  et transition écologique.
                </p>
                <span>Explorer <i className="bi bi-arrow-right"></i></span>
              </Link>
            </div>

            <div className="col-md-6 col-lg-3">
              <Link to="/collections" className="home-collection-card">
                <div className="home-card-3d">
                  <MiniScene shape="rocket" color="#f97316" />
                </div>
                <h3>Mobilité</h3>
                <p>
                  Transports, exploration spatiale
                  et déplacements du futur.
                </p>
                <span>Explorer <i className="bi bi-arrow-right"></i></span>
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="home-final-cta">
        <div className="container">
          <div className="final-cta-box">

            <div>
              <span className="section-label">
                LE VOYAGE NE FAIT QUE COMMENCER
              </span>

              <h2>
                Et si le futur
                <br />
                <span>s'écrivait maintenant ?</span>
              </h2>

              <p>
                Découvrez les histoires qui ont changé
                le monde et imaginez celles qui restent
                à écrire.
              </p>
            </div>

            <Link to="/timeline" className="hero-primary-btn">
              Entrer dans le musée
              <i className="bi bi-arrow-up-right"></i>
            </Link>

          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;