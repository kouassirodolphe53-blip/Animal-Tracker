# Animal Farm Tracker

## 🇫🇷 Français

### Description
Animal Farm Tracker est une application React construite avec Vite. Elle permet de gérer des comptes utilisateurs, de se connecter, de modifier un profil, et de suivre un registre d'animaux avec filtres et édition.

### Fonctionnalités
- Authentification avec connexion et inscription.
- Enregistrement d'utilisateur dans `localStorage` ou `sessionStorage` selon l'option "Se souvenir de moi".
- Tableau de bord des animaux avec recherche, filtres par espèce et statut, ajout, édition et suppression d'animaux.
- Support multilingue : français, anglais et allemand.
- Profil utilisateur avec mise à jour du nom et du mot de passe.

### Installation
1. Ouvrir un terminal dans le dossier du projet.
2. Installer les dépendances :

```bash
npm install
```

3. Lancer le serveur de développement :

```bash
npm run dev
```

4. Ouvrir l'application dans le navigateur avec l'URL indiquée par Vite.

### Structure du projet
- `src/App.jsx` : composant principal qui gère l'état global, l'authentification et la navigation.
- `src/Components/` : composants de l'interface utilisateur (authentification, tableau de bord, profil, formulaire animal, carte animal).
- `src/translations.js` : texte multilingue pour l'interface.
- `src/App.css` et `src/index.css` : styles globaux et présentation.

### Utilisation
- Créer un compte ou se connecter avec l'utilisateur par défaut : `admin@farm.com` / `farm1234`.
- Aller dans le tableau de bord pour gérer les animaux.
- Modifier le profil et changer la langue via le sélecteur.

## 🇩🇪 Deutsch

### Beschreibung
Animal Farm Tracker ist eine React-Anwendung, die mit Vite erstellt wurde. Sie ermöglicht die Verwaltung von Benutzerkonten, das Einloggen, das Bearbeiten von Profilen und das Verfolgen von Tieren mit Filterfunktionen und Bearbeitung.

### Funktionen
- Authentifizierung mit Login und Registrierung.
- Speicherung des Benutzers in `localStorage` oder `sessionStorage` je nach Option "Angemeldet bleiben".
- Tierübersicht mit Suche, Filtern nach Art und Status, Hinzufügen, Bearbeiten und Löschen von Tieren.
- Mehrsprachigkeit: Französisch, Englisch und Deutsch.
- Benutzerprofil mit Namens- und Passwortänderung.

### Installation
1. Terminal im Projektordner öffnen.
2. Abhängigkeiten installieren:

```bash
npm install
```

3. Entwicklungsserver starten:

```bash
npm run dev
```

4. Die Anwendung im Browser unter der von Vite angezeigten URL öffnen.

### Projektstruktur
- `src/App.jsx` : Hauptkomponente, die den globalen Zustand, Authentifizierung und Navigation verwaltet.
- `src/Components/` : UI-Komponenten (Authentifizierung, Dashboard, Profil, Tierformular, Tierkarte).
- `src/translations.js` : mehrsprachige Texte für die Oberfläche.
- `src/App.css` und `src/index.css` : globale Styles und Layout.

### Verwendung
- Erstelle ein Konto oder melde dich mit dem Standardbenutzer an: `admin@farm.com` / `farm1234`.
- Gehe zum Dashboard, um Tiere zu verwalten.
- Bearbeite das Profil und wechsle die Sprache über die Auswahl. 
die Dateistruktur deines Projekts in VS Code. Hier ist, was du siehst:
Der Ordner Components/ enthält 8 React-Komponenten, jede mit einer klaren Aufgabe:

AnimalCard.jsx — die Karte eines Tieres (was man im Dashboard sieht)
AnimalForm.jsx — das Formular zum Hinzufügen/Bearbeiten eines Tieres
AnimalTracker.jsx — das Haupt-Dashboard mit der Liste und den Filtern
AuthPage.jsx — die Seite, die Login und Registrierung umschließt
HomePage.jsx — die Startseite (vor dem Einloggen)
LoginForm.jsx — das Login-Formular
ProfilePage.jsx — die Seite zur Profilverwaltung
SignupForm.jsx — das Registrierungsformular

Die Dateien im src/-Stammverzeichnis :

App.jsx — der Dirigent: verwaltet den globalen Zustand, die Authentifizierung und entscheidet, welche Komponente angezeigt wird
translations.js — alle Texte auf DE/EN/FR
App.css / index.css — die globalen Styles
main.jsx — der React-Einstiegspunkt (bindet <App /> ins DOM ein)

Die Konfigurationsdateien :

vite.config.js — Konfiguration des Bundlers Vite
package.json — die Projektabhängigkeiten
index.html — die HTML-Wurzeldatei, in die React injiziert wird
eslint.config.js — Code-Qualitätsregeln
