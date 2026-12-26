# Choix de conception

## Recevoir les nouveautés

L'application interroge l'API toutes les cinq secondes et ne demande que ce qu'elle n'a pas encore. Un WebSocket serait plus réactif, mais demanderait de gérer les reconnexions, surtout sur mobile, pour un délai de quelques secondes acceptable ici.

## Un curseur plutôt qu'une date

La première version demandait les tâches créées « après la date de la dernière reçue ». Deux tâches créées à la même milliseconde de part et d'autre d'une page de 20 faisaient disparaître la seconde. L'API renvoie maintenant un curseur formé de la date et de l'identifiant de la dernière tâche, et l'index MongoDB suit le même ordre. Le paramètre `after`, prévu par l'énoncé, reste disponible.

L'application lit toutes les pages en attente avant de se rendormir et ne lance jamais deux lectures en même temps : une réponse lente aurait sinon ajouté les mêmes tâches deux fois.

Limite connue : si plusieurs serveurs aux horloges décalées écrivaient dans la même base, une tâche datée d'avant le curseur pourrait être manquée. Un numéro de séquence réglerait ce cas.

## Erreurs

Une donnée invalide donne un code 400 et un message. Une panne donne un code 500 sans détail interne, le détail étant écrit dans le journal du serveur. L'application affiche un bandeau et réessaie seule, sans perdre la liste.

## Simulation

Une seule simulation tourne à la fois : une seconde demande reçoit un code 409. Son état est gardé en mémoire, elle s'arrête donc avec le serveur.
