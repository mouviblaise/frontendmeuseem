/*import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import '../styles/jury-access.css';

const API_URL = 'http://localhost/museum-2046-api/api';

function JuryAccess() {
    const [authenticated, setAuthenticated] = useState(false);
    const [checking, setChecking] = useState(true);
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Vérifier si une session existe déjà
    useEffect(() => {
        let active = true;

        async function checkSession() {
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

        checkSession();

        return () => {
            active = false;
        };
    }, []);

    // Connexion du jury
    async function handleLogin(event) {
        event.preventDefault();

        setError('');
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/login.php`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ password })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || 'Connexion impossible.');
            }

            setPassword('');
            setAuthenticated(true);

        } catch (err) {
            setError(err.message);

        } finally {
            setLoading(false);
        }
    }

    // Vérification en cours
    if (checking) {
        return (
            <div className="jury-access-loading">
                <div className="spinner-border text-info"></div>
                <p>Vérification de votre accès...</p>
            </div>
        );
    }

    // Si le jury est déjà connecté ou vient de se connecter
    if (authenticated) {
        return <Navigate to="/jury/stats" replace />;
    }

    // Formulaire de connexion
    return (
        <div className="jury-access-page">

            <div className="jury-login-card">

                <div className="jury-login-icon">
                    <i className="bi bi-shield-lock"></i>
                </div>

                <span className="jury-login-eyebrow">
                    MUSEUM 2046
                </span>

                <h1>Accès au jury</h1>

                <p>
                    Connectez-vous pour consulter les statistiques
                    de fréquentation du musée.
                </p>

                <form onSubmit={handleLogin}>

                    <label htmlFor="jury-password">
                        Mot de passe
                    </label>

                    <input
                        id="jury-password"
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Saisissez votre mot de passe"
                        autoComplete="current-password"
                        required
                    />

                    {error && (
                        <div className="jury-login-error" role="alert">
                            <i className="bi bi-exclamation-circle"></i>
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading || !password.trim()}
                    >
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm"></span>
                                Connexion...
                            </>
                        ) : (
                            <>
                                Accéder aux statistiques
                                <i className="bi bi-arrow-right"></i>
                            </>
                        )}
                    </button>

                </form>

                <div className="jury-login-footer">
                    <i className="bi bi-lock-fill"></i>
                    Accès réservé aux membres autorisés.
                </div>

            </div>

        </div>
    );
}

export default JuryAccess;//*/