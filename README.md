# Mes tâches

**LAHRACH Nour** · Big Data & Cloud Computing · ENSET Mohammedia

TP 03 du module *XML, Frameworks et NoSQL* — [Énoncé du TP](ENONCE.md)

Cette application React permet de suivre ses tâches, de filtrer la liste et de voir combien de tâches restent à faire. Le titre de l’onglet affiche ce nombre, même lorsque la liste est filtrée.

## Fonctionnalités

- Ajouter une tâche avec le bouton **Ajouter** ou la touche **Entrée**. Le formulaire ignore les titres vides.
- Cocher une tâche pour la marquer comme terminée, la décocher ou la supprimer.
- Afficher **Toutes** les tâches, celles **À faire** ou celles **Terminées**.
- Consulter les statistiques de la liste complète, quel que soit le filtre actif.
- Lire l’heure locale et utiliser un compteur indépendant avec remise à zéro.

Au démarrage, l’application charge les cinq tâches de [taches.json](mes-taches/public/taches.json). Deux sont terminées et trois restent à faire. Les modifications sont conservées en mémoire jusqu’au rechargement de la page.

## Lancement local

Prérequis — Node.js 20.19+ dans la branche 20, ou Node.js 22.12 et versions ultérieures, avec npm.

~~~bash
git clone https://github.com/5NOUR5/tp-react-taches.git
cd tp-react-taches/mes-taches
npm install
npm run dev
~~~

Ouvrir l’adresse indiquée par Vite dans le terminal, généralement [http://localhost:5173](http://localhost:5173).

## Organisation du code

Le projet utilise **React**, **JavaScript (JSX)**, **CSS** et **Vite**.

- [App.jsx](mes-taches/src/App.jsx) gère les tâches et le filtre avec `useState`. Les effets chargent les données et actualisent le titre de l’onglet.
- [components/](mes-taches/src/components/) regroupe les composants de l’interface. Ils reçoivent les données et les fonctions de rappel par leurs props.
- [Horloge.jsx](mes-taches/src/components/Horloge.jsx) démarre un minuteur avec `useEffect` et l’arrête au démontage du composant.
- [ressources/](ressources/) contient les fichiers CSS et JSON fournis pour le TP.

## Vérifications

Dans le dossier `mes-taches`, lancer `npm run lint` pour analyser le code avec Oxlint et `npm run build` pour générer la version de production dans `dist/`.
