import { useLocation } from 'react-router-dom';

function ShareButtons() {
    const location = useLocation();

    const pageUrl = encodeURIComponent(
        window.location.origin + location.pathname + location.search
    );

    const pageTitle = encodeURIComponent(document.title);

    const facebookUrl =
        `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`;

    const linkedInUrl =
        `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`;

    return (
        <div className="share-container">
            <h5 className="share-title">Partager cette découverte</h5>

            <div className="share-buttons">

                <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="share-btn share-facebook"
                    aria-label="Partager sur Facebook"
                >
                    <i className="bi bi-facebook"></i>
                    Facebook
                </a>

                <a
                    href={linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="share-btn share-linkedin"
                    aria-label="Partager sur LinkedIn"
                >
                    <i className="bi bi-linkedin"></i>
                    LinkedIn
                </a>

            </div>
        </div>
    );
}

export default ShareButtons;