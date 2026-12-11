/*import '../styles/legal.css';

function PrivacyPolicy() {
    return (
        <div className="legal-page">
            <div className="legal-container">

                <span className="legal-eyebrow">
                    MUSEUM 2046
                </span>

                <h1>Politique de confidentialité</h1>

                <p className="legal-updated">
                    Dernière mise à jour : 4 décembre 2026
                </p>

                <section>
                    <h2>1. Introduction</h2>

                    <p>
                        La protection de votre vie privée est une
                        priorité pour MUSEUM 2046.
                    </p>

                    <p>
                        Cette politique explique les données
                        susceptibles d'être traitées lors de votre
                        navigation, les finalités de ces traitements,
                        leur durée de conservation et les droits
                        dont vous disposez.
                    </p>

                    <p>
                        Les traitements sont réalisés conformément
                        au Règlement général sur la protection
                        des données (RGPD) et à la loi Informatique
                        et Libertés.
                    </p>
                </section>

                <section>
                    <h2>2. Responsable du traitement</h2>

                    <p>
                        Le responsable du traitement est :
                    </p>

                    <ul>
                        <li>
                            <strong>Nom :</strong>
                            [Nom de la personne ou de l'organisation]
                        </li>

                        <li>
                            <strong>Adresse :</strong>
                            [Adresse postale]
                        </li>

                        <li>
                            <strong>Contact :</strong>
                            [Adresse e-mail]
                        </li>
                    </ul>
                </section>

                <section>
                    <h2>3. Mesure d'audience</h2>

                    <p>
                        MUSEUM 2046 utilise un dispositif interne
                        développé en PHP et MySQL afin de mesurer
                        la fréquentation de ses différentes pages.
                    </p>

                    <p>
                        Lorsqu'une page publique est consultée,
                        le site transmet son chemin d'accès à
                        une API interne.
                    </p>

                    <p>
                        Les informations enregistrées dans la base
                        de données sont :
                    </p>

                    <ul>
                        <li>Le chemin de la page consultée ;</li>
                        <li>La date de consultation ;</li>
                        <li>Le nombre total de consultations de cette page pour cette date.</li>
                    </ul>

                    <p>
                        Les consultations sont regroupées par page
                        et par jour. Le système ne crée pas
                        d'identifiant individuel de visiteur et
                        ne conserve pas d'historique individuel
                        de navigation dans la table des statistiques.
                    </p>

                    <p>
                        Ce dispositif ne crée pas de cookie
                        analytique et ne fait appel à aucun
                        fournisseur externe de mesure d'audience.
                    </p>

                    <p>
                        Les statistiques sont utilisées uniquement
                        pour comprendre la fréquentation du musée
                        et améliorer son fonctionnement.
                    </p>
                </section>

                <section>
                    <h2>4. Journaux techniques du serveur</h2>

                    <p>
                        Le serveur web Apache utilise des journaux
                        techniques afin d'assurer la sécurité,
                        le diagnostic et la maintenance du site.
                    </p>

                    <p>
                        Le journal des accès peut enregistrer :
                    </p>

                    <ul>
                        <li>L'adresse IP de connexion ;</li>
                        <li>La date et l'heure de la requête ;</li>
                        <li>La ressource demandée ;</li>
                        <li>La méthode HTTP utilisée ;</li>
                        <li>Le code de réponse HTTP ;</li>
                        <li>La taille de la réponse.</li>
                    </ul>

                    <p>
                        Le journal des erreurs peut contenir
                        des informations techniques relatives
                        au fonctionnement du serveur.
                    </p>

                    <p>
                        Ces informations sont utilisées à des
                        fins de sécurité, de détection des
                        dysfonctionnements et de maintenance.
                        Elles ne sont pas utilisées pour établir
                        des profils publicitaires.
                    </p>
                </section>

                <section>
                    <h2>5. Authentification de l'espace jury</h2>

                    <p>
                        L'espace jury est réservé aux personnes
                        autorisées.
                    </p>

                    <p>
                        Pour protéger cet espace, le système
                        utilise un mécanisme d'authentification
                        reposant sur :
                    </p>

                    <ul>
                        <li>Un mot de passe conservé sous forme hachée ;</li>
                        <li>Une session technique d'authentification ;</li>
                        <li>Une vérification des droits d'accès aux pages protégées.</li>
                    </ul>

                    <p>
                        Une session inactive est automatiquement
                        expirée après 30 minutes selon la
                        configuration de l'application.
                    </p>

                    <p>
                        Un cookie technique de session PHP peut
                        être utilisé pour maintenir l'authentification
                        du membre du jury.
                    </p>

                    <p>
                        Ce cookie est strictement lié à la sécurité
                        et au fonctionnement de l'espace réservé.
                        Il n'est pas utilisé pour mesurer l'audience
                        du site.
                    </p>
                </section>

                <section>
                    <h2>6. Partage sur les réseaux sociaux</h2>

                    <p>
                        Le site propose des liens permettant
                        de partager certaines pages sur Facebook
                        et LinkedIn.
                    </p>

                    <p>
                        Ces fonctionnalités prennent la forme
                        de liens ordinaires. Aucun module social
                        externe n'est chargé automatiquement
                        pendant la navigation.
                    </p>

                    <p>
                        Lorsque vous cliquez sur un bouton
                        de partage, vous êtes redirigé vers
                        la plateforme concernée.
                    </p>

                    <p>
                        La plateforme peut alors traiter des
                        informations relatives à votre visite
                        conformément à sa propre politique
                        de confidentialité.
                    </p>

                    <p>
                        Nous vous invitons à consulter les
                        politiques de confidentialité des
                        plateformes concernées.
                    </p>
                </section>

                <section>
                    <h2>7. Cookies et traceurs</h2>

                    <p>
                        Le dispositif interne de mesure d'audience
                        décrit dans cette politique ne dépose
                        aucun cookie analytique.
                    </p>

                    <p>
                        Le fonctionnement de l'espace jury peut
                        nécessiter un cookie technique de session
                        afin de maintenir une authentification.
                    </p>

                    <p>
                        Les plateformes sociales peuvent utiliser
                        leurs propres technologies lorsque vous
                        quittez notre site pour accéder à leurs
                        services.
                    </p>
                </section>

                <section>
                    <h2>8. Bases légales des traitements</h2>

                    <h3>Mesure d'audience</h3>

                    <p>
                        La mesure d'audience repose sur l'intérêt
                        légitime du responsable du traitement à
                        connaître la fréquentation globale de son
                        site et à améliorer son fonctionnement.
                    </p>

                    <h3>Journaux techniques</h3>

                    <p>
                        La journalisation repose sur l'intérêt
                        légitime du responsable du traitement
                        à assurer la sécurité et le bon
                        fonctionnement de son infrastructure.
                    </p>

                    <h3>Authentification du jury</h3>

                    <p>
                        L'authentification repose sur l'intérêt
                        légitime à protéger l'accès à l'espace
                        réservé et à empêcher les accès non autorisés.
                    </p>
                </section>

                <section>
                    <h2>9. Durées de conservation</h2>

                    <ul>
                        <li>
                            <strong>Statistiques d'audience :</strong>
                            25 mois maximum.
                        </li>

                        <li>
                            <strong>Journaux techniques Apache :</strong>
                            6 mois maximum.
                        </li>

                        <li>
                            <strong>Sessions du jury :</strong>
                            expiration après 30 minutes d'inactivité.
                        </li>

                        <li>
                            <strong>Mot de passe haché :</strong>
                            pendant la durée d'existence du compte autorisé,
                            puis suppression lors de sa suppression.
                        </li>
                    </ul>

                    <p>
                        Les durées indiquées doivent être appliquées
                        par des mécanismes techniques de suppression
                        ou de purge adaptés.
                    </p>
                </section>

                <section>
                    <h2>10. Destinataires des données</h2>

                    <p>
                        Les données sont accessibles uniquement
                        aux personnes habilitées, dans la limite
                        de leurs missions.
                    </p>

                    <p>
                        Les statistiques agrégées peuvent être
                        consultées depuis l'espace réservé au jury.
                    </p>

                    <p>
                        L'hébergeur du site peut également intervenir
                        dans le cadre de ses prestations techniques.
                    </p>
                </section>

                <section>
                    <h2>11. Sécurité</h2>

                    <p>
                        MUSEUM 2046 met en œuvre différentes
                        mesures techniques destinées à protéger
                        les données et les accès :
                    </p>

                    <ul>
                        <li>Requêtes SQL préparées avec PDO ;</li>
                        <li>Validation des données reçues par l'API ;</li>
                        <li>Contrôle des origines autorisées ;</li>
                        <li>Protection des routes réservées au jury ;</li>
                        <li>Hachage des mots de passe ;</li>
                        <li>Régénération de l'identifiant de session après authentification ;</li>
                        <li>Journalisation des événements techniques.</li>
                    </ul>
                </section>

                <section>
                    <h2>12. Vos droits</h2>

                    <p>
                        Conformément au RGPD, vous disposez,
                        selon les conditions applicables,
                        de droits concernant vos données personnelles,
                        notamment :
                    </p>

                    <ul>
                        <li>Droit d'accès ;</li>
                        <li>Droit de rectification ;</li>
                        <li>Droit à l'effacement ;</li>
                        <li>Droit à la limitation du traitement ;</li>
                        <li>Droit d'opposition.</li>
                    </ul>

                    <p>
                        Pour exercer vos droits, vous pouvez
                        contacter le responsable du traitement :
                    </p>

                    <p>
                        <strong>[Adresse e-mail de contact]</strong>
                    </p>

                    <p>
                        Vous pouvez également introduire une
                        réclamation auprès de la Commission
                        nationale de l'informatique et des libertés
                        (CNIL).
                    </p>

                    <p>
                        <a
                            href="https://www.cnil.fr/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Consulter le site officiel de la CNIL
                        </a>
                    </p>
                </section>

                <section>
                    <h2>13. Modification de la politique</h2>

                    <p>
                        Cette politique peut être mise à jour
                        afin de tenir compte des évolutions
                        techniques, organisationnelles ou
                        réglementaires du site.
                    </p>

                    <p>
                        La date de dernière mise à jour est
                        indiquée en haut de cette page.
                    </p>
                </section>

            </div>
        </div>
    );
}

export default PrivacyPolicy;*/