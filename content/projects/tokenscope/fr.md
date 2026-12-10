# Tokenscope

Un espace de travail partagé où les équipes d’ingénierie voient ce que leur coûte l’usage des modèles de langage : les applications envoient leurs traces d’utilisation, et Tokenscope en estime le coût, le présente en direct et répond aux questions à son sujet.

## Problème

Les équipes qui s’appuient sur des modèles de langage paient chaque jeton, mais la facture dit rarement à quelle application, quel workflow ou quel modèle l’argent est allé. Tokenscope recueille une trace de chaque appel à un modèle (le fournisseur et le modèle, le workflow, le nombre de jetons, la latence et le résultat) et en tire un coût estimé que toute l’équipe peut explorer.

## Contraintes

Nous l’avons réalisé à l’École 42, en équipe de cinq, par sprints : chaque ticket avait un responsable, et un coéquipier relisait chaque pull request avant sa fusion. Les fonctionnalités devaient venir de la liste de modules fixée par l’école pour ce projet.

Les coûts sont des estimations tirées des prix historiques du catalogue, pas des montants facturés. L’assistant ne doit voir que les données auxquelles la personne qui pose la question a accès, et les clés du fournisseur de modèles de langage ne quittent jamais le serveur.

## Conception

Le frontend est en React et TypeScript, le backend en NestJS, et les données sont dans PostgreSQL, le tout démarré ensemble avec Docker Compose.

J’ai posé les bases de l’interface : Tailwind CSS et un preset shadcn/ui pour les couleurs, la typographie et les arrondis, avec un mode sombre, et les premiers composants partagés (boutons, champs, libellés et cartes) sur les pages de connexion et d’inscription.

## Réalisation

J’ai réalisé l’authentification de bout en bout. Côté navigateur : les pages d’inscription et de connexion, avec la validation des formulaires, et des routes qui envoient vers l’inscription les visiteurs non connectés. Côté serveur : le module NestJS qui les sert, qui hache les mots de passe avec Argon2, émet des jetons d’accès JWT signés et protège chaque route qui n’est pas déclarée publique. J’ai ensuite relié les pages à cette API, à la place des données fictives du début.

J’ai aussi réalisé le backend de l’assistant du tableau de bord. Pour chaque question, il prépare un instantané des statistiques du projet pour les dates et les filtres choisis, limité à ce que la personne peut voir, et transmet la réponse de Gemini au navigateur au fil de sa rédaction. Sans identifiants Gemini, il indique que l’assistant n’est pas disponible, et le reste de l’application continue de fonctionner.

![L’assistant du tableau de bord à côté des graphiques de coûts, en train de calculer le coût journalier médian à partir des chiffres du projet](assistant.jpg)

## Tests

Chaque partie de l’authentification a ses tests unitaires : les services, les jetons, le garde JWT, et les données de connexion et d’inscription. Des tests de bout en bout font tourner l’API sur une vraie base de données, et d’autres vérifient les critères d’acceptation du ticket. Côté navigateur, les tests couvrent les appels à l’API, le client HTTP et l’état de connexion. L’assistant est testé avec un faux modèle de langage, de vrais sockets et PostgreSQL.

## Résultats

Tokenscope tourne comme une seule pile Docker Compose, servie en HTTPS. Une équipe peut s’inscrire, réunir ses projets dans une organisation, envoyer des traces par l’API publique et suivre le coût estimé, les jetons, la latence et les erreurs sur un tableau de bord en direct, exportable en CSV ou en PDF. Chaque membre du projet peut interroger l’assistant sur ces chiffres, et ses réponses ne s’appuient que sur les données auxquelles il a accès.
