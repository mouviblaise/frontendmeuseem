
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { Float, Stars, OrbitControls } from '@react-three/drei';
import ShareButtons from './ShareButtons';
import './Footer.css';

function HolographicSphere() {
    return (
        <Float
            speed={2}
            rotationIntensity={1.5}
            floatIntensity={2}
        >
            <mesh>
                <icosahedronGeometry args={[1.3, 2]} />
                <meshStandardMaterial
                    color="#00e5ff"
                    wireframe
                    emissive="#0088ff"
                    emissiveIntensity={2}
                />
            </mesh>

            <mesh>
                <icosahedronGeometry args={[1.15, 2]} />
                <meshBasicMaterial
                    color="#ffffff"
                    wireframe
                    transparent
                    opacity={0.15}
                />
            </mesh>
        </Float>
    );
}

function Footer() {
    return (
        <footer className="museum-footer">

            {/* Univers 3D */}
            <div className="footer-3d-scene">
                <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                    <ambientLight intensity={1} />
                    <pointLight position={[5, 5, 5]} intensity={3} />

                    <Stars
                        radius={50}
                        depth={50}
                        count={1200}
                        factor={4}
                        saturation={0}
                        fade
                        speed={1}
                    />

                    <HolographicSphere />

                    <OrbitControls
                        enableZoom={false}
                        enablePan={false}
                        autoRotate
                        autoRotateSpeed={1}
                    />
                </Canvas>
            </div>

            {/* Contenu du footer */}
            <div className="footer-content">

                <div className="footer-brand">
                    <h2>MUSEUM <span>2046</span></h2>
                    <p>
                        Explorer le passé, comprendre le présent,
                        imaginer le futur.
                    </p>
                </div>

                {/* Liens légaux */}
                <div className="footer-legal-links">
                    <Link to="/mentions-legales">
                        Mentions légales
                    </Link>

                    <Link to="/privacy-policy">
                        Politique de confidentialité
                    </Link>

                    <Link to="/jury" className="footer-jury-link">
                        <i className="bi bi-shield-lock-fill"></i>
                        Espace jury
                    </Link>
                </div>

                {/* Réseaux sociaux */}
                <div className="footer-share">
                    <ShareButtons />
                </div>

                {/* Copyright */}
                <p className="footer-copyright">
                    © 2046 MUSEUM 2046 — Tous droits réservés.
                </p>

            </div>

        </footer>
    );
}

export default Footer;
