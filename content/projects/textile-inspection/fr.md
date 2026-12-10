# Inspection textile

Un système d’inspection automatisé pour une usine textile : une caméra linéaire observe le tissu qui défile, et chaque défaut est marqué et enregistré pour l’équipe qualité.

## Conception

Une caméra linéaire lit le tissu ligne par ligne pendant qu’il défile dans la machine d’inspection, au-dessus d’un rétroéclairage. J’ai conçu et réalisé le système : j’ai choisi les composants électroniques et électriques, et prévu comment un PC sous Python échangerait des données avec l’automate de la machine.

L’armoire de commande réunit l’automate, un switch réseau, des relais, une alimentation et les protections électriques.

![Plan de l’armoire de commande : une carte électronique, l’automate et un switch réseau sur le rail du haut ; borniers, relais, protections et alimentation en dessous](panel-layout.jpg)

## Réalisation

Un programme Python sur le PC dialogue directement avec l’automate, de machine à machine, et l’automate fait marquer chaque défaut sur le tissu. Chaque défaut est enregistré dans une base de données.

J’ai réalisé l’interface qui enregistre les images et affiche les statistiques de qualité. L’équipe a câblé l’armoire de commande et monté la caméra au-dessus de la machine.

![L’armoire de commande câblée : alimentation, switch réseau, relais, carte électronique et borniers sur rails DIN](control-panel.jpg)

## Résultats

Nous avons prototypé le support de caméra par itérations, une version après l’autre, jusqu’à ce que la caméra capte une meilleure image du tissu.

Le système enregistre les défauts dans une base de données pendant que le tissu défile. Les superviseurs de zone se sont servis des tableaux de bord Power BI que j’ai créés pour coordonner le contrôle qualité.

J’ai planifié les jalons sous Microsoft Project et dirigé une équipe de deux personnes, et nous avons livré dans les délais malgré de fortes contraintes de production.

![Premier prototype : deux bras fixés en haut de la machine, la caméra tenue par des pièces rouges imprimées en 3D](mount-prototype-1.jpg)
![Deuxième prototype : la caméra sur un bras réglable en aluminium, sur un pied, au bureau](mount-prototype-2.jpg)
![À l’établi : la caméra sur une rotule réglable, sur un rail entraîné par une vis](mount-on-rail.jpg)
![Sur la machine : la rotule de la caméra sur un profilé en aluminium, tenue par des pièces vertes et rouges imprimées en 3D](mount-on-machine.jpg)
![L’installation terminée : le tissu éclairé par l’arrière sur la machine d’inspection, les supports de caméra au-dessus, et l’écran et le clavier de l’opérateur](camera-installed.jpg)
