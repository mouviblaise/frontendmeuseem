import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import '../styles/guided-tour.css';
import '../styles/guided-tour-3d.css';

const tourStops = [
  {
    year: '2007',
    period: 'ARCHIVES HISTORIQUES',
    title: 'Le monde tient dans une poche',
    subtitle: 'La révolution du smartphone',
    description:
      'Le lancement du premier iPhone marque un tournant dans l’histoire du téléphone mobile. Les interfaces tactiles et les applications mobiles vont progressivement transformer nos usages.',
    discovery: 'Une nouvelle manière de communiquer et d’accéder à Internet.',
    color: 'history',
    shape: 'phone',
  },
  {
    year: '2012',
    period: 'ARCHIVES HISTORIQUES',
    title: 'Modifier le vivant',
    subtitle: 'La révolution CRISPR-Cas9',
    description:
      'Les travaux de Jennifer Doudna et Emmanuelle Charpentier contribuent au développement de CRISPR-Cas9, une technologie qui ouvre de nouvelles perspectives pour l’édition du génome.',
    discovery: 'Une avancée majeure pour la recherche génétique.',
    color: 'history',
    shape: 'dna',
  },
  {
    year: '2015',
    period: 'ARCHIVES HISTORIQUES',
    title: 'Écouter l’univers',
    subtitle: 'La découverte des ondes gravitationnelles',
    description:
      'La collaboration LIGO annonce la première détection directe d’ondes gravitationnelles, confirmant une prédiction majeure de la relativité générale.',
    discovery: 'Une nouvelle fenêtre pour observer l’univers.',
    color: 'history',
    shape: 'waves',
  },
  {
    year: '2022',
    period: 'ARCHIVES HISTORIQUES',
    title: 'L’intelligence artificielle entre dans le quotidien',
    subtitle: 'Une nouvelle ère numérique',
    description:
      'Le télescope spatial James Webb dévoile ses premières images scientifiques et ChatGPT est rendu public. Deux événements qui illustrent les possibilités nouvelles de la science et du numérique.',
    discovery: 'De nouvelles perspectives pour explorer et comprendre le monde.',
    color: 'history',
    shape: 'ai',
  },
  {
    year: '2035',
    period: 'SCÉNARIO FICTIF',
    title: 'Les villes deviennent intelligentes',
    subtitle: 'Une nouvelle organisation urbaine',
    description:
      'Imaginons des villes dans lesquelles les bâtiments communiquent avec les réseaux énergétiques, optimisent leurs consommations et partagent leurs ressources.',
    discovery: 'Un futur possible fondé sur la coopération et la sobriété énergétique.',
    color: 'future',
    shape: 'city',
  },
  {
    year: '2046',
    period: 'SCÉNARIO FICTIF',
    title: 'L’humanité explore de nouveaux horizons',
    subtitle: 'Le musée des futurs possibles',
    description:
      'Dans notre vision de 2046, les innovations scientifiques, environnementales et technologiques ouvrent de nouvelles possibilités pour l’humanité.',
    discovery: 'Le futur reste à inventer. Quelle sera votre contribution ?',
    color: 'future',
    shape: 'rocket',
  },
];

const SPACING = 10; // distance entre deux salles
const COLORS = { history: '#2563eb', future: '#7c3aed' };

/* ---------- OBJETS 3D ---------- */

function Shape({ type, color }) {
  const mat = { color, roughness: 0.3, metalness: 0.2 };

  switch (type) {
    case 'phone':
      return (
        <group rotation={[0, 0.4, 0]}>
          <RoundedBox args={[1.1, 2.2, 0.12]} radius={0.12} smoothness={4}>
            <meshStandardMaterial color="#1e293b" roughness={0.2} metalness={0.6} />
          </RoundedBox>
          <mesh position={[0, 0, 0.07]}>
            <planeGeometry args={[0.95, 2.0]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
          </mesh>
        </group>
      );
    case 'dna':
      return (
        <mesh>
          <torusKnotGeometry args={[0.8, 0.22, 160, 24, 2, 5]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      );
    case 'waves':
      return (
        <group rotation={[Math.PI / 2.5, 0, 0]}>
          {[0.5, 0.9, 1.3, 1.7].map((r) => (
            <mesh key={r}>
              <torusGeometry args={[r, 0.04, 16, 80]} />
              <meshStandardMaterial {...mat} />
            </mesh>
          ))}
          <mesh>
            <sphereGeometry args={[0.2, 24, 24]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
        </group>
      );
    case 'ai':
      return (
        <group>
          <mesh>
            <icosahedronGeometry args={[1.1, 1]} />
            <meshStandardMaterial {...mat} wireframe />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.55, 0]} />
            <meshStandardMaterial {...mat} emissive={color} emissiveIntensity={0.5} />
          </mesh>
        </group>
      );
    case 'city':
      return (
        <group>
          {[
            [-0.9, 0.7, 0, 0.6, 1.4],
            [-0.2, 1.1, 0.2, 0.7, 2.2],
            [0.6, 0.9, -0.1, 0.6, 1.8],
            [1.2, 0.5, 0.2, 0.5, 1.0],
            [0.2, 0.4, -0.7, 0.8, 0.8],
          ].map(([x, y, z, w, h], i) => (
            <mesh key={i} position={[x, y - 0.7, z]}>
              <boxGeometry args={[w, h, w]} />
              <meshStandardMaterial {...mat} />
            </mesh>
          ))}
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
    default:
      return null;
  }
}

function Exhibit({ stop, index, active }) {
  const ref = useRef();
  const color = COLORS[stop.color];

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.5;
    const target = active ? 1.15 : 0.8;
    ref.current.scale.lerp(new THREE.Vector3(target, target, target), 0.08);
  });

  return (
    <group position={[0, 0, -index * SPACING]}>
      {/* piédestal */}
      <mesh position={[0, 0.35, 0]} receiveShadow>
        <cylinderGeometry args={[1.5, 1.7, 0.7, 48]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 0.04, 48]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={active ? 0.6 : 0.1} />
      </mesh>

      {/* objet flottant */}
      <Float speed={2} floatIntensity={0.6} rotationIntensity={0}>
        <group ref={ref} position={[0, 2.3, 0]}>
          <Shape type={stop.shape} color={color} />
        </group>
      </Float>

      {/* année en 3D */}
      <Text
        position={[0, 4.5, 0]}
        fontSize={1}
        color={color}
        anchorX="center"
        anchorY="middle"
        fillOpacity={active ? 1 : 0.35}
      >
        {stop.year}
      </Text>

      {/* lumière sur l'étape active */}
      {active && <pointLight position={[0, 4, 3]} intensity={30} color={color} distance={14} />}

      {/* arche d'entrée de la salle */}
      <mesh position={[-4, 2.5, -SPACING / 2]}>
        <boxGeometry args={[0.3, 5, 0.3]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      <mesh position={[4, 2.5, -SPACING / 2]}>
        <boxGeometry args={[0.3, 5, 0.3]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
    </group>
  );
}

/* ---------- CAMÉRA QUI AVANCE ---------- */

function CameraRig({ step }) {
  const lookAt = useRef(new THREE.Vector3(0, 2.3, 0));

  useFrame((state) => {
    const z = -step * SPACING;
    const target = new THREE.Vector3(
      state.pointer.x * 1.2,
      3.2 + state.pointer.y * 0.4,
      z + 8
    );
    state.camera.position.lerp(target, 0.04);
    lookAt.current.lerp(new THREE.Vector3(0, 2.3, z), 0.06);
    state.camera.lookAt(lookAt.current);
  });

  return null;
}

function Scene({ step }) {
  const length = tourStops.length * SPACING + 30;

  return (
    <>
      <color attach="background" args={['#f8fafc']} />
      <fog attach="fog" args={['#f8fafc', 10, 38]} />

      <ambientLight intensity={1.1} />
      <directionalLight position={[6, 10, 6]} intensity={1.4} />

      {/* sol du musée */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -length / 2 + 15]}>
        <planeGeometry args={[40, length]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.4} metalness={0.1} />
      </mesh>
      <gridHelper args={[length, length / 2, '#cbd5e1', '#e2e8f0']} position={[0, 0.01, -length / 2 + 15]} />

      <Sparkles count={90} scale={[16, 7, length]} position={[0, 3, -length / 2 + 15]} size={3} speed={0.3} color="#94a3b8" />

      {tourStops.map((stop, i) => (
        <Exhibit key={stop.year} stop={stop} index={i} active={i === step} />
      ))}

      <CameraRig step={step} />
    </>
  );
}

/* ---------- PAGE ---------- */

function GuidedTour() {
  const [currentStep, setCurrentStep] = useState(0);

  const activeStop = tourStops[currentStep];
  const progress = ((currentStep + 1) / tourStops.length) * 100;

  const nextStep = () =>
    setCurrentStep((p) => Math.min(p + 1, tourStops.length - 1));
  const previousStep = () => setCurrentStep((p) => Math.max(p - 1, 0));
  const restartTour = () => setCurrentStep(0);

  return (
    <div className="guided-tour-page">
      {/* HERO */}
      <section className="guided-tour-hero">
        <div className="guided-tour-hero-decoration"></div>
        <div className="container guided-tour-hero-content">
          <span className="guided-tour-eyebrow">
            <i className="bi bi-compass"></i>
            EXPÉRIENCE IMMERSIVE
          </span>
          <h1>
            Votre voyage à travers <span>40 ans d’innovation.</span>
          </h1>
          <p>
            Prenez place, ouvrez les portes du temps et laissez-vous guider
            à travers les découvertes qui ont transformé notre monde et les
            futurs que nous pouvons imaginer.
          </p>
          <a href="#start-tour" className="guided-tour-start">
            Commencer la visite
            <i className="bi bi-arrow-down"></i>
          </a>
        </div>
      </section>

      {/* PARCOURS */}
      <section className="container guided-tour-section" id="start-tour">
        <div className="guided-tour-heading">
          <span className="section-label">VOTRE PARCOURS</span>
          <h2>Le voyage dans le temps commence ici.</h2>
          <p>
            Six étapes pour explorer les grandes transformations de notre
            époque et découvrir les possibilités de demain.
          </p>
        </div>

        {/* PROGRESSION */}
        <div className="tour-progress-container">
          <div className="tour-progress-info">
            <span>PROGRESSION DE LA VISITE</span>
            <strong>
              ÉTAPE {currentStep + 1} / {tourStops.length}
            </strong>
          </div>
          <div
            className="tour-progress-track"
            role="progressbar"
            aria-valuenow={currentStep + 1}
            aria-valuemin="1"
            aria-valuemax={tourStops.length}
            aria-label="Progression de la visite"
          >
            <div className="tour-progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        {/* SCÈNE 3D */}
        <div className="tour-3d-stage">
          <Canvas camera={{ position: [0, 3.2, 8], fov: 50 }} dpr={[1, 2]}>
            <Scene step={currentStep} />
          </Canvas>

          <article className={`tour-3d-card ${activeStop.color}`}>
            <span className="tour-stop-period">
              <i className="bi bi-circle-fill"></i>
              {activeStop.period}
            </span>
            <h3>{activeStop.title}</h3>
            <h4>{activeStop.subtitle}</h4>
            <p>{activeStop.description}</p>
            <div className="tour-discovery">
              <i className="bi bi-lightbulb"></i>
              <div>
                <span>À RETENIR</span>
                <p>{activeStop.discovery}</p>
              </div>
            </div>
          </article>
        </div>

        {/* NAVIGATION */}
        <div className="tour-navigation">
          <button
            type="button"
            className="tour-previous"
            onClick={previousStep}
            disabled={currentStep === 0}
          >
            <i className="bi bi-arrow-left"></i>
            Précédent
          </button>

          {currentStep < tourStops.length - 1 ? (
            <button type="button" className="tour-next" onClick={nextStep}>
              Étape suivante
              <i className="bi bi-arrow-right"></i>
            </button>
          ) : (
            <button type="button" className="tour-next" onClick={restartTour}>
              Recommencer la visite
              <i className="bi bi-arrow-repeat"></i>
            </button>
          )}
        </div>

        {/* REPÈRES CHRONOLOGIQUES */}
        <div className="tour-timeline">
          {tourStops.map((stop, index) => (
            <button
              type="button"
              key={stop.year}
              className={`tour-timeline-point ${index === currentStep ? 'active' : ''} ${stop.color}`}
              onClick={() => setCurrentStep(index)}
              aria-label={`Aller à l'étape ${index + 1} : ${stop.year}`}
              aria-current={index === currentStep ? 'step' : undefined}
            >
              <span className="tour-point-dot"></span>
              <span className="tour-point-year">{stop.year}</span>
            </button>
          ))}
        </div>
      </section>

      {/* FIN DE VISITE */}
      <section className="container guided-tour-ending">
        <div className="tour-ending-icon">
          <i className="bi bi-infinity"></i>
        </div>
        <span className="section-label">LE FUTUR VOUS APPARTIENT</span>
        <h2>
          Et maintenant, <span>quelle histoire allons-nous écrire ?</span>
        </h2>
        <p>
          Chaque innovation commence par une idée. À vous d'explorer les
          collections et les expositions qui racontent cette aventure.
        </p>
        <div className="tour-ending-buttons">
          <Link to="/collections">
            Découvrir les collections
            <i className="bi bi-arrow-right"></i>
          </Link>
          <Link to="/exhibitions">
            Voir les expositions
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default GuidedTour;