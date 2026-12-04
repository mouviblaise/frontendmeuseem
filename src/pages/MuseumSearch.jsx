import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Sparkles } from '@react-three/drei';
import { searchMuseum } from '../utils/searchMuseum';
import '../styles/museum-search.css';
import '../styles/museum-search-3d.css';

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
                                <torusGeometry args={[1.1, 0.025, 16, 100]} />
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

        case 'bust':
            return (
                <group position={[0, -0.5, 0]}>
                    <mesh position={[0, -0.1, 0]} scale={[1, 0.85, 0.62]}>
                        <sphereGeometry args={[0.85, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
                        <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
                    </mesh>
                    <mesh position={[0, 0.7, 0]}>
                        <cylinderGeometry args={[0.15, 0.18, 0.3, 24]} />
                        <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
                    </mesh>
                    <mesh position={[0, 1.12, 0]} scale={[0.9, 1.1, 0.95]}>
                        <sphereGeometry args={[0.42, 40, 40]} />
                        <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
                    </mesh>
                    <mesh position={[0, 0.2, 0]} scale={[1.01, 0.86, 0.63]}>
                        <torusGeometry args={[0.85, 0.014, 8, 80]} />
                        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
                    </mesh>
                </group>
            );

        case 'cubes':
            return (
                <group position={[0, -0.5, 0]}>
                    <RoundedBox args={[1.3, 0.7, 1.3]} radius={0.08} position={[0, 0.35, 0]}>
                        <meshStandardMaterial {...mat} />
                    </RoundedBox>
                    <RoundedBox args={[0.95, 0.6, 0.95]} radius={0.08} position={[0.1, 1.0, 0]} rotation={[0, 0.5, 0]}>
                        <meshStandardMaterial color="#e2e8f0" roughness={0.4} />
                    </RoundedBox>
                    <RoundedBox args={[0.6, 0.5, 0.6]} radius={0.08} position={[0, 1.55, 0]} rotation={[0, -0.3, 0]}>
                        <meshStandardMaterial {...mat} />
                    </RoundedBox>
                </group>
            );

        case 'station':
            return (
                <group rotation={[0.4, 0, 0.2]}>
                    <mesh rotation={[0, 0, Math.PI / 2]}>
                        <cylinderGeometry args={[0.28, 0.28, 1.8, 32]} />
                        <meshStandardMaterial color="#f8fafc" roughness={0.3} metalness={0.4} />
                    </mesh>
                    <mesh rotation={[Math.PI / 2, 0, 0]}>
                        <torusGeometry args={[0.9, 0.12, 16, 64]} />
                        <meshStandardMaterial {...mat} />
                    </mesh>
                    {[-1.4, 1.4].map((x) => (
                        <mesh key={x} position={[x, 0, 0]}>
                            <boxGeometry args={[0.9, 0.04, 1.2]} />
                            <meshStandardMaterial color="#1e3a8a" metalness={0.6} roughness={0.3} />
                        </mesh>
                    ))}
                </group>
            );

        case 'compass':
            return (
                <group rotation={[0.9, 0, 0]}>
                    <mesh>
                        <torusGeometry args={[1.0, 0.08, 16, 80]} />
                        <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.3} />
                    </mesh>
                    <mesh rotation={[Math.PI / 2, 0, 0]}>
                        <cylinderGeometry args={[0.95, 0.95, 0.05, 48]} />
                        <meshStandardMaterial color="#f8fafc" roughness={0.4} />
                    </mesh>
                    <group rotation={[0, 0, 0.7]}>
                        <mesh position={[0, 0.45, 0.05]}>
                            <coneGeometry args={[0.14, 0.9, 4]} />
                            <meshStandardMaterial color="#ef4444" />
                        </mesh>
                        <mesh position={[0, -0.45, 0.05]} rotation={[Math.PI, 0, 0]}>
                            <coneGeometry args={[0.14, 0.9, 4]} />
                            <meshStandardMaterial color="#cbd5e1" />
                        </mesh>
                    </group>
                    <mesh position={[0, 0, 0.1]}>
                        <sphereGeometry args={[0.08, 16, 16]} />
                        <meshStandardMaterial color="#0f172a" />
                    </mesh>
                </group>
            );

        default:
            return (
                <group>
                    <mesh>
                        <octahedronGeometry args={[0.9, 0]} />
                        <meshStandardMaterial {...mat} flatShading />
                    </mesh>
                    <mesh>
                        <octahedronGeometry args={[1.1, 0]} />
                        <meshStandardMaterial color={color} wireframe transparent opacity={0.5} />
                    </mesh>
                </group>
            );
    }
}

/* ---------- MINI-SCÈNE (créée seulement quand elle est visible) ---------- */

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

/* ---------- LOUPE (HERO) ---------- */

function OrbitItem({ type, color }) {
    return (
        <mesh>
            {type === 'octa' && <octahedronGeometry args={[0.3, 0]} />}
            {type === 'knot' && <torusKnotGeometry args={[0.2, 0.07, 64, 12]} />}
            {type === 'ico' && <icosahedronGeometry args={[0.28, 0]} />}
            {type === 'box' && <boxGeometry args={[0.38, 0.38, 0.38]} />}
            {type === 'cone' && <coneGeometry args={[0.24, 0.5, 16]} />}
            <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={0.35}
                roughness={0.3}
                metalness={0.2}
            />
        </mesh>
    );
}

function Magnifier({ active }) {
    const group = useRef();
    const orbit = useRef();

    const items = [
        { type: 'octa', color: '#2563eb' },
        { type: 'knot', color: '#ec4899' },
        { type: 'ico', color: '#16a34a' },
        { type: 'box', color: '#f97316' },
        { type: 'cone', color: '#7c3aed' },
    ];

    useFrame((state, delta) => {
        if (orbit.current) orbit.current.rotation.y += delta * 0.5;
        if (group.current) {
            const s = active ? 1.2 : 1;
            group.current.scale.x += (s - group.current.scale.x) * 0.08;
            group.current.scale.y = group.current.scale.z = group.current.scale.x;
            group.current.rotation.y +=
                (state.pointer.x * 0.5 - group.current.rotation.y) * 0.05;
            group.current.rotation.x +=
                (-state.pointer.y * 0.3 - group.current.rotation.x) * 0.05;
        }
    });

    return (
        <>
            <Float speed={1.6} floatIntensity={0.5} rotationIntensity={0}>
                <group ref={group}>
                    <group rotation={[0, 0, 0.8]}>
                        <mesh>
                            <torusGeometry args={[1.1, 0.13, 24, 80]} />
                            <meshStandardMaterial color="#2563eb" roughness={0.25} metalness={0.5} />
                        </mesh>
                        <mesh>
                            <circleGeometry args={[1.05, 48]} />
                            <meshStandardMaterial color="#bfdbfe" transparent opacity={0.35} side={2} />
                        </mesh>
                        <mesh position={[0, -1.95, 0]}>
                            <cylinderGeometry args={[0.15, 0.19, 1.4, 24]} />
                            <meshStandardMaterial color="#0f172a" roughness={0.5} />
                        </mesh>
                    </group>

                    <group ref={orbit} rotation={[0.35, 0, 0.1]}>
                        {items.map((item, i) => {
                            const a = (i / items.length) * Math.PI * 2;
                            return (
                                <group key={item.type} position={[Math.cos(a) * 3.1, 0, Math.sin(a) * 3.1]}>
                                    <OrbitItem type={item.type} color={item.color} />
                                </group>
                            );
                        })}
                    </group>
                </group>
            </Float>

            <Sparkles count={60} scale={[9, 8, 4]} size={3} speed={0.3} color="#94a3b8" />
        </>
    );
}

/* ---------- CHOIX DE L'OBJET SELON LE RÉSULTAT ---------- */

function pickShape(item) {
    const category = (item.category || '').toLowerCase();

    if (category.includes('innovation')) return 'chip';
    if (category.includes('découverte')) return 'atom';
    if (category.includes('inventrice') || category.includes('inventeur')) return 'bust';
    if (category.includes('collection')) return 'cubes';
    if (category.includes('exposition')) return 'station';
    return 'gem';
}

const ERA_COLORS = {
    history: '#2563eb',
    future: '#7c3aed',
    collection: '#06b6d4'
};

/* ---------- PAGE ---------- */

function MuseumSearch() {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('');
    const [era, setEra] = useState('');

    const [showFilters, setShowFilters] = useState(false);

    const results = searchMuseum(query, {
        category,
        era
    });

    const handleReset = () => {
        setQuery('');
        setCategory('');
        setEra('');
    };

    const hasSearch = query.trim() !== '' || category !== '' || era !== '';

    const getEraClass = (itemEra) => {
        if (itemEra === 'Histoire') return 'history';
        if (itemEra === 'Futur imaginé') return 'future';
        return 'collection';
    };

    return (
        <div className="museum-search-page">

            {/* HERO */}
            <section className="search-hero">

                <div className="search-hero-content">

                    <span className="search-eyebrow">
                        <i className="bi bi-stars"></i>
                        CENTRE DE RECHERCHE MUSEUM 2046
                    </span>

                    <h1>
                        Explorez.
                        <span>Découvrez.</span>
                        Comprenez.
                    </h1>

                    <p>
                        Une invention, une personnalité, une découverte
                        scientifique ou un futur possible...
                        Retrouvez tout ce qui compose notre musée.
                    </p>

                </div>

                {/* SCÈNE 3D : la loupe réagit à la recherche */}
                <div className="search-hero-3d" aria-hidden="true">
                    <Canvas camera={{ position: [0, 0, 9.5], fov: 45 }} dpr={[1, 2]}>
                        <ambientLight intensity={1.2} />
                        <directionalLight position={[4, 6, 5]} intensity={1.4} />
                        <pointLight position={[-4, -2, 3]} intensity={10} color="#ec4899" />
                        <Magnifier active={hasSearch} />
                    </Canvas>
                </div>

            </section>

            {/* SEARCH ENGINE */}
            <section className="search-engine-section">

                <div className="search-box">

                    <i className="bi bi-search search-main-icon"></i>

                    <input
                        type="search"
                        placeholder="Que souhaitez-vous découvrir ?"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        aria-label="Rechercher dans le musée"
                    />

                    {query && (
                        <button
                            className="search-clear"
                            onClick={() => setQuery('')}
                            aria-label="Effacer la recherche"
                        >
                            <i className="bi bi-x-lg"></i>
                        </button>
                    )}

                    <button
                        className="search-filter-toggle"
                        onClick={() => setShowFilters(!showFilters)}
                        aria-expanded={showFilters}
                    >
                        <i className="bi bi-sliders"></i>
                        Filtres
                    </button>

                </div>

                {/* FILTERS */}
                {showFilters && (

                    <div className="search-filters">

                        <div className="filter-group">

                            <label htmlFor="search-category">
                                Catégorie
                            </label>

                            <select
                                id="search-category"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                <option value="">Toutes les catégories</option>
                                <option value="Innovation">Innovation</option>
                                <option value="Découverte scientifique">
                                    Découverte scientifique
                                </option>
                                <option value="Inventrice">Inventrice</option>
                                <option value="Inventeur et scientifique">
                                    Inventeur et scientifique
                                </option>
                                <option value="Collection">Collection</option>
                                <option value="Exposition prospective">
                                    Exposition prospective
                                </option>
                                <option value="Inventrice fictive">
                                    Inventrice fictive
                                </option>
                                <option value="Inventeur fictif">
                                    Inventeur fictif
                                </option>
                            </select>

                        </div>

                        <div className="filter-group">

                            <label htmlFor="search-era">
                                Période
                            </label>

                            <select
                                id="search-era"
                                value={era}
                                onChange={(e) => setEra(e.target.value)}
                            >
                                <option value="">Toutes les périodes</option>
                                <option value="Histoire">2006 — 2026 · Histoire</option>
                                <option value="Futur imaginé">2027 — 2046 · Futur imaginé</option>
                                <option value="Collection">Collections</option>
                            </select>

                        </div>

                        <button
                            className="reset-filters"
                            onClick={handleReset}
                        >
                            <i className="bi bi-arrow-counterclockwise"></i>
                            Réinitialiser
                        </button>

                    </div>

                )}

                {/* SEARCH RESULTS */}
                <div className="search-results">

                    {!hasSearch ? (

                        <div className="search-empty">

                            <div className="search-empty-3d">
                                <MiniScene shape="compass" color="#2563eb" />
                            </div>

                            <h2>Votre exploration commence ici.</h2>

                            <p>
                                Saisissez un mot-clé pour découvrir
                                les trésors de MUSEUM 2046.
                            </p>

                            <div className="search-suggestions">

                                <span>Essayez :</span>

                                {['Intelligence artificielle', 'ADN', 'Espace', 'Jennifer Doudna'].map(
                                    (suggestion) => (
                                        <button
                                            key={suggestion}
                                            onClick={() => setQuery(suggestion)}
                                        >
                                            {suggestion}
                                        </button>
                                    )
                                )}

                            </div>

                        </div>

                    ) : (

                        <>

                            <div className="search-results-header">

                                <div>
                                    <span className="search-results-label">
                                        RÉSULTATS DE L'EXPLORATION
                                    </span>

                                    <h2>
                                        {results.length} résultat(s) trouvé(s)
                                    </h2>
                                </div>

                                <button
                                    className="search-reset-link"
                                    onClick={handleReset}
                                >
                                    Effacer la recherche
                                </button>

                            </div>

                            {results.length > 0 ? (

                                <div className="search-results-grid">

                                    {results.map((item, index) => (

                                        <article
                                            className="search-result-card"
                                            key={`${item.title}-${index}`}
                                        >

                                            <div className="result-card-top">

                                                <span className={`result-era ${getEraClass(item.era)}`}>
                                                    {item.era}
                                                </span>

                                                <span className="result-year">
                                                    {item.year}
                                                </span>

                                            </div>

                                            <div className="result-card-3d">
                                                <MiniScene
                                                    shape={pickShape(item)}
                                                    color={ERA_COLORS[getEraClass(item.era)]}
                                                />
                                            </div>

                                            <span className="result-category">
                                                {item.category}
                                            </span>

                                            <h3>{item.title}</h3>

                                            <p>{item.description}</p>

                                            <div className="result-keywords">
                                                {item.keywords.slice(0, 3).map((keyword) => (
                                                    <span key={keyword}>
                                                        #{keyword}
                                                    </span>
                                                ))}
                                            </div>

                                            <Link
                                                to={item.path}
                                                className="result-discover"
                                            >
                                                Découvrir
                                                <i className="bi bi-arrow-up-right"></i>
                                            </Link>

                                        </article>

                                    ))}

                                </div>

                            ) : (

                                <div className="search-no-results">

                                    <i className="bi bi-search"></i>

                                    <h3>Aucun résultat trouvé</h3>

                                    <p>
                                        Nous n'avons trouvé aucun élément
                                        correspondant à votre recherche.
                                        Essayez d'autres mots-clés ou
                                        modifiez vos filtres.
                                    </p>

                                    <button onClick={handleReset}>
                                        Réinitialiser la recherche
                                    </button>

                                </div>

                            )}

                        </>

                    )}

                </div>

            </section>

            {/* FOOTER CTA */}
            <section className="search-bottom-cta">

                <span>AU-DELÀ DU CONNU</span>

                <h2>
                    Le prochain chapitre de l'histoire
                    reste à découvrir.
                </h2>

                <Link to="/guided-tour">
                    Commencer la visite guidée
                    <i className="bi bi-arrow-right"></i>
                </Link>

            </section>

        </div>
    );
}

export default MuseumSearch;