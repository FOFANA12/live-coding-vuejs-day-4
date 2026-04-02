# 🗓️ Résumé du jour

## 🔧 Frontend (Vue.js)

- Installation et configuration de **Pinia** pour la gestion globale du state  
- Utilisation des **props** pour la transmission de données du composant parent vers l’enfant  
- Utilisation des **events (`emit`)** pour permettre à un composant enfant de notifier le parent d’une action  
- Mise en place des **alias de chemins avec Vite** afin de simplifier les imports  
- Intégration des icônes avec **Lucide**  

---

## 🧱 Bonnes pratiques – Structure des stores

- Centralisation des stores dans un dossier dédié : `stores/`  
- Mise en place d’un fichier d’entrée `stores/index.js` pour une exposition globale  
- Organisation des stores par domaine métier :  
  - `user.js` → gestion des utilisateurs  
  - `counter.js` → exemple ou logique simple  
  - `...`  
- Séparation claire des responsabilités pour améliorer :  
  - la lisibilité  
  - la maintenabilité  
  - la scalabilité  

---