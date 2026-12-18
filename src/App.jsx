import { useEffect, useRef } from 'react';
import {
    Routes,
    Route,
    useLocation
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import JuryProtectedRoute from './components/JuryProtectedRoute';

import Home from './pages/Home';
import Timeline from './pages/Timeline';
import Collections from './pages/Collections';
import Inventors from './pages/Inventors';
import Exhibitions from './pages/Exhibitions';
import GuidedTour from './pages/GuidedTour';
import FutureChallenge from './pages/FutureChallenge';
import MuseumSearch from './pages/MuseumSearch';
//import LegalNotice from './pages/LegalNotice';
//import PrivacyPolicy from './pages/PrivacyPolicy';

import JuryAccess from './pages/JuryAccess';
import JuryStats from './pages/JuryStats';

const API_URL = 'http://localhost/museum-2046-api/api/track-visit.php';

function AnalyticsTracker() {
    const location = useLocation();
    const lastTrackedPath = useRef(null);

    useEffect(() => {
        const currentPath = location.pathname;

        if (lastTrackedPath.current === currentPath) {
            return;
        }

        lastTrackedPath.current = currentPath;

        // Exclure l'espace Jury des statistiques publiques
        if (currentPath.startsWith('/jury')) {
            return;
        }

        fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                page: currentPath
            })
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Erreur lors de la mesure d’audience.');
                }

                return response.json();
            })
            .then((data) => {
                if (!data.success) {
                    console.error('Mesure d’audience :', data.message);
                }
            })
            .catch((error) => {
                console.error('Erreur API MUSEUM 2046 :', error);
            });

    }, [location.pathname]);

    return null;
}

function App() {
    return (
        <>
            <Navbar />

            <AnalyticsTracker />

            <main>
                <Routes>
                    {/* Pages publiques */}
                    <Route path="/" element={<Home />} />
                    <Route path="/timeline" element={<Timeline />} />
                    <Route path="/collections" element={<Collections />} />
                    <Route path="/inventors" element={<Inventors />} />
                    <Route path="/exhibitions" element={<Exhibitions />} />
                    <Route path="/guided-tour" element={<GuidedTour />} />
                    <Route path="/future-challenge" element={<FutureChallenge />} />
                    <Route path="/search" element={<MuseumSearch />} />

                    {/* Documents juridiques */}
                    <Route path="/mentions-legales" element={<LegalNotice />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />

                    {/* Connexion du jury */}
                    <Route path="/jury" element={<JuryAccess />} />

                    {/* Routes protégées */}
                    <Route element={<JuryProtectedRoute />}>
                        <Route
                            path="/jury/stats"
                            element={<JuryStats />}
                        />
                    </Route>
                </Routes>
            </main>

            {/* Pied de page */}
            <Footer />
        </>
    );
}

export default App;