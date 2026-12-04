# REGISTRE DES TRAITEMENTS DE DONNÉES PERSONNELLES
## Projet MUSEUM 2046

**Version :** 1.0  
**Date de mise à jour :** 4 décembre 2026  
**Projet :** MUSEUM 2046 — Musée des inventions et des futurs possibles  
**Responsable du traitement :** [Nom et prénom du responsable]  
**Contact :** [Adresse e-mail de contact]  
**Hébergement :** [Nom et coordonnées de l'hébergeur]

---

# 1. Présentation générale

MUSEUM 2046 est une plateforme web interactive consacrée aux inventions, découvertes et innovations qui ont marqué la période 2006-2046.

Le site permet aux visiteurs de consulter une chronologie, de découvrir des collections, des inventeurs et des expositions, ainsi que d'explorer différents contenus consacrés aux technologies et aux futurs possibles.

Dans le cadre de son fonctionnement, le site met en œuvre plusieurs traitements techniques susceptibles de concerner des données personnelles.

Le présent document recense ces traitements, leurs finalités, les données concernées, leurs bases légales, leurs destinataires et leurs durées de conservation.

# 2. Traitement n° 1 : Mesure d'audience

### 2.1. Identification du traitement

- **Nom :** Mesure d'audience du site MUSEUM 2046.
- **Finalité :** Mesurer la fréquentation des différentes pages et comprendre les habitudes générales de consultation afin d'améliorer le site.
- **Base légale :** Intérêt légitime du responsable du traitement, sous réserve de documenter la mise en balance des intérêts.

### 2.2. Données collectées

Le compteur d'audience enregistre uniquement :

- Le chemin de la page consultée.
- La date de consultation.
- Le nombre total de consultations par page et par jour.

Les données sont enregistrées dans une table MySQL nommée `visits`.

Le système utilise une agrégation quotidienne : chaque consultation augmente le compteur correspondant à une page et à une date.

**Le compteur ne crée pas d'identifiant individuel et ne dépose aucun cookie destiné à la mesure d'audience. Il ne collecte volontairement ni adresse IP, ni identifiant de navigateur, ni référent dans la table `visits`.**

Il ne permet donc pas d'identifier les visiteurs uniques.

### 2.3. Destinataires

- Les personnes habilitées à administrer le site.
- Les membres autorisés à consulter le tableau de bord des statistiques.
- L'hébergeur, dans le cadre de ses prestations techniques.

Aucun prestataire externe de mesure d'audience n'est actuellement intégré au compteur.

### 2.4. Durée de conservation

Une durée maximale de conservation de **25 mois** est retenue comme règle de gestion proposée pour les statistiques agrégées.

Une purge automatique est prévue à l'aide d'un script PHP exécuté périodiquement.

**Cette durée ne devra être considérée comme effectivement appliquée qu'après la configuration et la vérification de la tâche automatique de suppression.**

### 2.5. Mesures de sécurité

- Utilisation de requêtes préparées PDO.
- Validation des chemins de pages autorisés.
- Contrôle des origines autorisées pour l'API.
- Accès aux statistiques réservé aux membres authentifiés du jury.
- Absence d'identifiant individuel dans le compteur.

---

# 3. Traitement n° 2 : Journalisation technique du serveur Apache

### 3.1. Identification du traitement

- **Nom :** Journalisation technique et sécurité du serveur.
- **Finalité :** Assurer la sécurité, diagnostiquer les dysfonctionnements, détecter les accès anormaux et maintenir le bon fonctionnement du site.
- **Base légale :** Intérêt légitime du responsable du traitement.

### 3.2. Données concernées

La configuration Apache actuellement utilisée permet notamment d'enregistrer dans les journaux d'accès :

- L'adresse IP du client (`%h`).
- La date et l'heure de la requête.
- La ressource demandée.
- Le statut de la réponse HTTP.
- Le volume de données transmis.

Les journaux d'erreurs Apache peuvent également contenir des informations techniques nécessaires au diagnostic des incidents.

La configuration actuelle utilise le format de journalisation `common`. Le référent HTTP et le User-Agent ne sont pas enregistrés dans ce format.

### 3.3. Emplacement des journaux

Sur l'environnement WAMP de développement :

- Journal des accès : `C:\wamp64\logs\access.log`
- Journal des erreurs : `C:\wamp64\logs\apache_error.log`

Ces chemins devront être vérifiés et adaptés à l'environnement de production.

### 3.4. Destinataires

- L'administrateur technique du projet.
- Les personnes habilitées à assurer la maintenance et la sécurité.
- L'hébergeur, dans le cadre de ses obligations techniques.

### 3.5. Durée de conservation

Une durée cible de conservation de **6 mois** est retenue pour les journaux techniques, sous réserve des besoins de sécurité et des obligations applicables.

La rotation et la suppression automatique des journaux doivent être configurées et vérifiées sur le serveur de production.

**À ce jour, aucune rotation automatique des journaux n'a été confirmée dans l'environnement de développement.**

### 3.6. Mesures de sécurité

- Limitation des accès aux fichiers journaux.
- Utilisation des journaux uniquement à des fins techniques et de sécurité.
- Protection de l'accès au serveur.
- Mise en place d'une politique de rotation et de suppression des journaux.

---

# 4. Traitement n° 3 : Authentification de l'espace jury

### 4.1. Identification du traitement

- **Nom :** Authentification et gestion des accès à l'espace jury.
- **Finalité :** Réserver l'accès au tableau de bord des statistiques aux personnes autorisées.
- **Base légale :** Intérêt légitime du responsable du traitement à protéger l'accès aux données statistiques et à sécuriser son application.

### 4.2. Données concernées

Le système utilise notamment :

- Un identifiant de connexion.
- Un mot de passe stocké sous forme de hachage.
- Un identifiant de session PHP.
- Des informations techniques liées à la session et à son expiration.

Les mots de passe ne sont pas conservés en clair.

### 4.3. Fonctionnement

L'authentification repose sur PHP et utilise :

- La vérification des mots de passe avec `password_verify()`.
- Le renouvellement de l'identifiant de session après authentification.
- Une session protégée par les paramètres de sécurité du cookie PHP.
- Une expiration après 30 minutes d'inactivité.
- Une vérification de l'authentification avant l'accès aux statistiques.

Le cookie de session PHP est un cookie technique nécessaire à l'authentification de l'espace jury. Il n'est pas utilisé pour mesurer l'audience.

### 4.4. Destinataires

- L'administrateur du site.
- Les membres du jury disposant d'un accès autorisé.

### 4.5. Durée de conservation

- **Session :** expiration après 30 minutes d'inactivité.
- **Mot de passe haché :** conservé pendant la durée d'existence du compte, puis supprimé lors de sa suppression.
- **Identifiant de connexion :** conservé pendant la durée d'existence du compte.

### 4.6. Mesures de sécurité

- Hachage des mots de passe.
- Vérification de l'authentification côté serveur.
- Régénération de l'identifiant de session.
- Cookie de session configuré avec `HttpOnly` et `SameSite=Strict`.
- Activation de l'attribut `Secure` lorsque la connexion utilise HTTPS.
- Expiration des sessions après une période d'inactivité.
- Protection des routes de consultation des statistiques.

---

# 5. Fonctionnalité de partage sur les réseaux sociaux

MUSEUM 2046 propose des boutons de partage vers Facebook et LinkedIn.

Le partage repose sur des liens classiques qui redirigent l'utilisateur vers les plateformes concernées.

Le site ne charge pas de script de suivi Facebook ou LinkedIn et n'intègre pas de bouton social nécessitant le chargement préalable d'un contenu tiers.

Lorsqu'un utilisateur clique sur un bouton de partage, il quitte le site ou ouvre la plateforme correspondante. Les traitements de données réalisés ensuite relèvent des politiques de confidentialité de ces plateformes.

Aucune donnée de profil social n'est collectée directement par MUSEUM 2046 dans le cadre de cette fonctionnalité.

# 6. Prestataires et services externes

| Service | Utilisation | Données concernées |
|---|---|---|
| PHP / MySQL | Fonctionnement du backend et stockage des statistiques | Données agrégées de fréquentation |
| Apache | Hébergement et journalisation technique | Données techniques de connexion |
| Facebook | Partage volontaire de contenus | Selon les traitements de la plateforme |
| LinkedIn | Partage volontaire de contenus | Selon les traitements de la plateforme |

Aucun outil externe de mesure d'audience n'est actuellement intégré.

Les coordonnées de l'hébergeur et le lieu d'hébergement devront être complétés avant la mise en production.

# 7. Droits des personnes concernées

Conformément au RGPD, les personnes concernées disposent, selon les conditions applicables, de droits :

- D'accès.
- De rectification.
- D'effacement.
- De limitation du traitement.
- D'opposition.

Les demandes peuvent être adressées au responsable du traitement à l'adresse suivante :

**Contact :** [Adresse e-mail de contact]

Les personnes concernées peuvent également introduire une réclamation auprès de la CNIL.

Site officiel : https://www.cnil.fr/

# 8. Suivi et mise à jour du registre

Ce registre doit être actualisé en cas de modification importante du fonctionnement du site, notamment :

- Ajout d'un nouvel outil de mesure d'audience.
- Intégration de nouveaux services tiers.
- Modification des données collectées.
- Modification des durées de conservation.
- Évolution du système d'authentification.
- Changement d'hébergeur.

**Document interne de référence — MUSEUM 2046.**