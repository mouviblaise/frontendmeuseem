# RÉFÉRENCES RÉGLEMENTAIRES ET JUSTIFICATION DES CHOIX TECHNIQUES
## Projet MUSEUM 2046

**Version :** 1.0  
**Date :** 4 décembre 2026

# 1. Cadre réglementaire applicable

La conception de MUSEUM 2046 prend en compte les principales dispositions françaises et européennes relatives à la protection des données personnelles et à la confidentialité des utilisateurs.

Les références principales sont les suivantes :

### Règlement général sur la protection des données (RGPD)

- **Article 5 :** principes relatifs au traitement des données personnelles, notamment la minimisation, la limitation des finalités et la limitation de conservation.
- **Article 6 :** conditions de licéité du traitement et bases légales.
- **Article 13 :** informations à fournir aux personnes concernées lors de la collecte de leurs données.
- **Article 25 :** protection des données dès la conception et par défaut (*Privacy by Design* et *Privacy by Default*).
- **Article 30 :** tenue d'un registre des activités de traitement lorsque cette obligation s'applique.

### Loi Informatique et Libertés

- **Article 82 :** dispositions relatives aux opérations de stockage d'informations ou d'accès à des informations déjà stockées dans le terminal d'un utilisateur.

# 2. Ressources officielles de la CNIL

Les recommandations suivantes ont servi de références pour orienter les choix techniques du projet.

### 2.1. Mesure d'audience

**CNIL — Solutions pour les outils de mesure d'audience**

https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience

Cette ressource présente les conditions strictes permettant à certains outils de mesure d'audience de bénéficier d'une exemption de consentement.

Elle rappelle notamment l'importance de limiter les finalités de mesure et d'éviter les mécanismes de suivi non nécessaires.

### 2.2. Journalisation et sécurité

**CNIL — Sécurité : tracer les opérations**

https://www.cnil.fr/fr/securite-tracer-les-operations

Cette ressource présente les recommandations relatives à la journalisation des opérations, à la surveillance des accès et à la conservation des traces techniques.

Elle permet notamment de justifier la mise en place de journaux Apache pour contribuer à la sécurité et au diagnostic du serveur.

### 2.3. Auto-évaluation de la mesure d'audience

**CNIL — Outil d'auto-évaluation de la mesure d'audience**

https://www.cnil.fr/sites/default/files/2025-07/outil_d_auto-evaluation_mesure_d_audience.pdf

Cet outil permet d'examiner les caractéristiques d'un dispositif de mesure d'audience afin de vérifier s'il respecte les conditions permettant éventuellement de bénéficier d'une exemption de consentement.

# 3. Justification de notre choix technique

Pour la mesure d'audience, MUSEUM 2046 utilise un compteur développé en PHP et MySQL.

Ce choix a été effectué afin de limiter au maximum les données collectées et de ne pas dépendre d'une plateforme externe de suivi.

Le fonctionnement repose sur les principes suivants :

- Aucun cookie destiné à la mesure d'audience n'est déposé.
- Aucun identifiant individuel de visiteur n'est créé.
- Aucune donnée de profilage n'est recherchée.
- Aucune donnée de navigation n'est transmise à un prestataire externe de mesure d'audience.
- Seuls les totaux de consultations par page et par jour sont enregistrés dans la table `visits`.

Le compteur ne collecte volontairement ni adresse IP, ni identifiant de navigateur, ni référent dans cette table.

Il permet de connaître les pages les plus consultées, sans chercher à identifier les visiteurs uniques.

Les journaux Apache constituent un traitement technique distinct : ils peuvent notamment contenir l'adresse IP et les informations relatives aux requêtes adressées au serveur.

# 4. Protection des données dès la conception

Le projet applique une démarche de protection des données dès la conception (*Privacy by Design*).

Cette démarche se traduit notamment par :

- La limitation des données collectées au strict nécessaire.
- L'utilisation de statistiques agrégées.
- L'absence de scripts de suivi publicitaire.
- L'absence de scripts sociaux intégrés sur les pages.
- La protection de l'espace jury par authentification.
- Le hachage des mots de passe.
- La validation des données transmises aux API.
- L'utilisation de requêtes préparées pour les opérations en base de données.
- La séparation entre les statistiques d'audience et les journaux techniques.

# 5. Partage sur les réseaux sociaux

Les boutons de partage Facebook et LinkedIn reposent sur des liens classiques.

Aucun script externe de suivi social n'est chargé automatiquement lors de l'ouverture des pages.

Le visiteur choisit volontairement de cliquer sur un bouton pour accéder à la plateforme concernée.

Cette approche permet de proposer une fonctionnalité de partage sans intégrer de mécanisme de suivi social sur le site.

# 6. Positionnement concernant l'exemption de consentement

Le compteur actuellement développé ne dépose aucun cookie destiné à la mesure d'audience et ne crée aucun identifiant individuel.

Il repose sur des données agrégées par page et par jour.

Nous avons donc privilégié une solution technique limitant les opérations de suivi et les données personnelles susceptibles d'être collectées.

Toutefois, nous ne prétendons pas que notre outil est certifié, homologué ou officiellement validé par la CNIL.

L'absence de cookie analytique ne constitue pas, à elle seule, une preuve de conformité à toutes les obligations applicables.

Le traitement reste documenté au regard du RGPD, notamment concernant sa finalité, sa base légale, sa durée de conservation et les mesures de sécurité mises en œuvre.

# 7. Conclusion

MUSEUM 2046 adopte une approche de protection des données dès sa conception.

Plutôt que d'intégrer des outils de suivi complexes, le projet privilégie une mesure d'audience interne, simple et agrégée, tout en séparant les statistiques de fréquentation des journaux techniques nécessaires à la sécurité du serveur.

Ces choix visent à concilier les besoins de fonctionnement et d'amélioration du site avec le respect de la vie privée des visiteurs.

**Document de référence réglementaire — MUSEUM 2046.**