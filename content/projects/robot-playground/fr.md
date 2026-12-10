# Robot Playground

Une fine couche au-dessus de LeRobot, en cours de réalisation, qui fait passer deux bras robotiques SO-100 de « branchés » à « prêts » en une commande, et montre exactement où une connexion casse.

## Problème

J’apprends l’apprentissage robotique avec deux bras SO-100 : un bras meneur que je guide à la main, et un bras suiveur qui le copie, tous deux pilotés par LeRobot. Chaque séance commençait par retrouver le port de chaque bras et retaper les mêmes arguments, et LeLab, l’outil graphique que j’utilisais, a cessé de voir les bras sans dire pourquoi.

J’ai suivi la connexion étape par étape, de l’adaptateur USB au fichier de calibration. Le système d’exploitation allait bien : les adaptateurs, le pilote et les permissions fonctionnaient. La panne venait de ce que LeLab avait enregistré : il retenait le bras suiveur par son nom côté noyau, `/dev/ttyACM4`, un nom qui change à chaque branchement, et ce périphérique n’existait plus. LeLab attendait aussi les bras SO-101, plus récents, leurs dossiers de calibration et une autre version de LeRobot.

![La connexion en huit étapes, de l’adaptateur USB à la version de LeRobot : l’adaptateur, le pilote et les permissions fonctionnent, le port enregistré par LeLab casse, et le nom du port, le type de robot, la calibration et la version ajoutent des risques](connection-chain.png)

## Contraintes

Mon ordinateur portable n’a pas de carte graphique en état de marche : la liaison avec sa GeForce MX150 a lâché, et la carte a disparu depuis novembre 2026. Sur son processeur, une étape d’entraînement prend 6,4 secondes, si bien qu’entraîner une politique prendrait environ une semaine. Le pilotage des bras en USB doit se faire sur le portable, en temps réel ; l’entraînement doit tourner sur des GPU loués, payés sur des crédits limités.

## Conception

Robot Playground enveloppe LeRobot, sans le remplacer ni le forker. Chaque appareil est mémorisé dans un profil par son numéro de série USB, qui ne change jamais, et retrouvé au moment de la connexion, quel que soit son port. Une commande de diagnostic parcourt la connexion dans l’ordre et, pour chaque étape, dit si elle réussit, montre la preuve (la commande et sa sortie) et propose une solution.

Le travail se répartit sur trois lieux, chacun avec un rôle : le portable pour tout ce qui est en temps réel, le Hub de Hugging Face pour conserver et partager les jeux de données et les modèles entraînés, et les GPU de Nebius pour l’entraînement. Chaque script qui démarre une machine GPU l’arrête aussi. Une interface web viendra ensuite, construite sur le même cœur que la ligne de commande, pour que les deux ne puissent jamais diverger.

Cette approche a été comparée à LeLab tel quel, aux commandes de LeRobot, à phosphobot et à un fork de LeLab. Seule la fine couche explique les pannes tout en retenant la configuration d’une séance à l’autre.

![Les trois lieux : le portable enregistre et pilote les bras, le Hub de Hugging Face conserve les jeux de données et les modèles entraînés, et Nebius entraîne sur GPU ; une liaison en direct fait ensuite tourner la politique entraînée sur le vrai bras](architecture.png)
