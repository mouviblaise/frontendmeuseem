import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const API_URL = 'http://localhost/museum-2046-api/api';

function JuryProtectedRoute() {
    const [authenticated, setAuthenticated] = useState(false);
    const [checking, setChecking] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;

        async function verifySession() {
            try {
                const response = await fetch(`${API_URL}/session.php`, {
                    method: 'GET',
                    credentials: 'include'
                });

                if (!response.ok) {
                    throw new Error('Vérification de session impossible.');
                }

                const data = await response.json();

                if (active) {
                    setAuthenticated(data.authenticated === true);
                }

            } catch (err) {
                if (active) {
                    setError(err.message);
                }

            } finally {
                if (active) {
                    setChecking(false);
                }
            }
        }

        verifySession();

        return () => {
            active = false;
        };
    }, []);

    if (checking) {
        return (
            <div className="jury-access-loading">
                <div className="spinner-border text-info"></div>
                <p>Vérification de vos autorisations...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="jury-access-loading">
                <p>{error}</p>
                <button onClick={() => window.location.reload()}>
                    Réessayer
                </button>
            </div>
        );
    }

    if (!authenticated) {
        return <Navigate to="/jury" replace />;
    }

    return <Outlet />;
}

export default JuryProtectedRoute;