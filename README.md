🎓 MyCampus App

Application mobile de gestion de campus universitaire développée avec React Native + Expo et Firebase.
Elle permet la gestion des étudiants, professeurs et administrateurs avec des fonctionnalités adaptées à chaque rôle.

👩‍💻 Réalisé par

Nom : Latifa Chraiha et Marwa Bellaj

Filière : 4ème année Ingénierie Informatique & Réseaux

Année universitaire : 2025 / 2026

           📌 Objectif du projet

Le but de ce projet est de développer une application mobile fonctionnelle permettant :

La gestion des cours universitaires

La consultation des notes et notifications

La gestion des utilisateurs selon leur rôle

La centralisation des données via Firebase

       🧩 Rôles et fonctionnalités

     👨‍🎓 Étudiant

Peut :

Se connecter / se déconnecter

Consulter son profil (avec avatar)

Voir ses cours

Voir ses notes (par matière)

Voir ses notifications

Ne peut pas :

Modifier les notes

Gérer les cours

Accéder aux dashboards Professeur / Admin

      👨‍🏫 Professeur

Peut :

Créer et gérer ses cours

Voir les étudiants inscrits à ses cours

Ajouter et modifier les notes

Envoyer des notifications aux étudiants

Gérer son profil

Ne peut pas :

Gérer les utilisateurs

Modifier les rôles

Accéder au dashboard Admin

     🛡️ Administrateur

Peut :

Gérer tous les utilisateurs

Gérer tous les cours

Ajouter / supprimer des données

Voir des statistiques globales

Superviser le système

        🗂️ Architecture du projet
        
src/
│
├── assets/               # Images, icônes, avatar placeholder
├── components/           # Composants réutilisables (Header, InfoCard…)
├── context/              # AuthContext
├── navigation/           # AppNavigator (Stack Navigation)
├── screens/              # Tous les écrans (Dashboards, Profile, CRUD…)
├── services/             # Firebase, APIs, uploadAvatar

      🔥 Backend – Firebase
🔐 Firebase Auth

Authentification par email / mot de passe

Gestion des sessions utilisateurs

      📊 Firestore – Collections
users
{
  "email": "student@gmail.com",
  "role": "student",
  "photoURL": "https://..."
}

courses
{
  "name": "Programmation Java",
  "professorId": "uid",
  "students": ["uid1", "uid2"]
}

grades
{
  "studentId": "uid",
  "courseId": "courseId",
  "grade": 15
}

notifications
{
  "userId": "uid",
  "message": "Votre note a été publiée",
  "createdAt": "timestamp"
}

     🖼️ Avatar utilisateur 

Sélection d’image depuis la galerie

Upload vers Firebase Storage (partiellement implémenté)

URL sauvegardée dans users/{uid}.photoURL

Affichage avec Avatar.Image

       🧭 Navigation

React Navigation – Stack Navigator

Navigation conditionnelle selon le rôle

Redirection automatique si rôle incorrect

      🛠️ Technologies utilisées

React Native

Expo

Firebase (Auth, Firestore, Storage)

React Navigation

React Native Paper

Expo Image Picker

JavaScript ES6+

      🚀 Installation et exécution
git clone https://github.com/Laty06/MyCampusApp
cd MyCampusApp
npm install
npx expo start

     ⚠️ Difficultés rencontrées

Gestion des permissions ImagePicker (iOS / Android)

Navigation conditionnelle par rôle

Liaison Firestore ↔ UI dynamique

Gestion des relations cours / étudiants / notes

     📸 Captures d’écran

| Écran                | Aperçu                                |
|-------------------   |---------------------------------------|
| Login                | ![](assets/screenshots/login.png)     |
| Dashboard Étudiant   | ![](assets/screenshots/student.png)   |
| Dashboard Professeur | ![](assets/screenshots/professor.png) |
| Dashboard Admin      | ![](assets/screenshots/admin.png)     |
| Registre             | ![](assets/screenshots/Registre.png)   |


     ✅ Conclusion

Ce projet m’a permis de maîtriser :

Le développement mobile avec React Native

L’intégration complète de Firebase

La gestion des rôles et permissions

Une architecture propre et professionnelle
