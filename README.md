# AtypikHouse - Plateforme de Location d'Habitats Atypiques

## 🏠 Description

AtypikHouse est une plateforme complète de location d'habitats atypiques permettant aux propriétaires de mettre en location leurs biens uniques (cabanes dans les arbres, yourtes, dômes, etc.) et aux voyageurs de découvrir et réserver ces expériences extraordinaires.

## 🚀 Fonctionnalités Principales

### Pour les Locataires
- ✅ Découverte et recherche d'habitats atypiques
- ✅ Système de réservation en ligne
- ✅ Paiement sécurisé (Stripe/PayPal Sandbox)
- ✅ Historique des réservations
- ✅ Système de commentaires et évaluations
- ✅ Contact direct avec les propriétaires

### Pour les Propriétaires
- ✅ Page dédiée avec calculateur de revenus
- ✅ Mise en ligne de propriétés
- ✅ Gestion du planning de disponibilité
- ✅ Gestion des réservations
- ✅ Configuration des équipements
- ✅ Propriétés dynamiques personnalisables
- ✅ Notifications en temps réel

### Pour les Administrateurs
- ✅ Gestion des utilisateurs et rôles
- ✅ Modération du contenu
- ✅ Gestion des équipements globaux
- ✅ Propriétés dynamiques par type d'habitat
- ✅ Notifications système

## 🛠 Architecture Technique

### Frontend (React.js avec SSR - Next.js 14)
- **Framework**: Next.js avec App Router et SSR
- **Styling**: Tailwind CSS
- **State Management**: React Query + Context API
- **Authentication**: JWT avec hooks personnalisés
- **Paiements**: Stripe Elements
- **Formulaires**: React Hook Form avec validation
- **Notifications**: React Toastify

### Backend (NestJS)
- **Framework**: NestJS avec TypeScript
- **Base de données**: MySQL avec TypeORM
- **Authentication**: JWT + Passport
- **Validation**: Class Validator
- **Documentation**: Swagger/OpenAPI
- **Sécurité**: Helmet, Rate Limiting, CORS
- **Paiements**: Stripe API
- **Emails**: Nodemailer

## 🔒 Sécurité Implémentée

### Protection contre les vulnérabilités
- ✅ **Injection SQL**: Utilisation d'ORM (TypeORM) avec requêtes paramétrées
- ✅ **XSS**: Validation et sanitisation des entrées avec DOMPurify
- ✅ **CSRF**: Tokens CSRF et validation des origines
- ✅ **Rate Limiting**: Limitation des requêtes par IP
- ✅ **Validation des données**: Class Validator côté backend
- ✅ **Authentification sécurisée**: JWT avec expiration, bcrypt pour les mots de passe
- ✅ **Headers de sécurité**: Helmet.js configuré
- ✅ **HTTPS**: Configuration pour la production
- ✅ **Gestion des fichiers**: Validation des types et tailles

### Bonnes pratiques appliquées
- ✅ **Principe de responsabilité unique (SRP)**
- ✅ **Code DRY (Don't Repeat Yourself)**
- ✅ **Nommage explicite et cohérent**
- ✅ **Gestion d'erreurs centralisée**
- ✅ **Logging et monitoring**
- ✅ **Tests unitaires de base**

## 📦 Installation et Déploiement

### Prérequis
- Node.js 18+
- MySQL 8.0+
- npm ou yarn

### Installation

1. **Cloner le projet**
\`\`\`bash
git clone <repository-url>
cd atypikhouse-platform
\`\`\`

2. **Installer les dépendances**
\`\`\`bash
npm install
cd frontend && npm install
cd ../backend && npm install
\`\`\`

3. **Configuration de la base de données MySQL**
\`\`\`bash
# Se connecter à MySQL
mysql -u root -p

# Exécuter le script de création
source scripts/001-create-mysql-database.sql
\`\`\`

4. **Variables d'environnement**
\`\`\`bash
# Backend
cp backend/.env.example backend/.env
# Configurer les variables dans backend/.env

# Frontend
cp frontend/.env.example frontend/.env.local
# Configurer les variables dans frontend/.env.local
\`\`\`

5. **Lancement en développement**
\`\`\`bash
# Terminal 1 - Backend
cd backend
npm run start:dev

# Terminal 2 - Frontend
cd frontend
npm run dev
\`\`\`

### Tests

\`\`\`bash
# Tests backend
cd backend
npm run test
npm run test:e2e

# Tests frontend
cd frontend
npm test
\`\`\`

## 🎯 Page "Devenir Propriétaire"

### Fonctionnalités de la page
- ✅ **Section Hero** avec appel à l'action
- ✅ **Navigation par onglets** (Avantages, Étapes, Calculateur, Témoignages)
- ✅ **Calculateur de revenus interactif** avec paramètres personnalisables
- ✅ **Témoignages** de propriétaires existants
- ✅ **Guide étape par étape** pour devenir propriétaire
- ✅ **Design responsive** et optimisé

### Calculateur de revenus
- Sélection du type d'habitat
- Ajustement du prix par nuit
- Configuration du taux d'occupation
- Bonus saisonnier
- Calcul automatique des revenus mensuels et annuels

## 🔧 Configuration des Paiements (Sandbox)

### Stripe
1. Créer un compte Stripe
2. Récupérer les clés de test
3. Configurer les webhooks pour `/api/payments/webhook`

### PayPal
1. Créer un compte développeur PayPal
2. Créer une application sandbox
3. Récupérer le Client ID de test

## 📱 Application Mobile

L'architecture actuelle permet l'extension vers une application mobile React Native en réutilisant :
- Les APIs backend existantes
- La logique métier
- Les types TypeScript
- Les hooks d'authentification

## 🚨 Limitations et Recommandations

### Limitations actuelles
- Les propriétés dynamiques nécessitent une interface d'administration complète
- Le système de notifications pourrait bénéficier de WebSockets
- Les images ne sont pas optimisées pour différentes résolutions
- Pas de système de cache Redis implémenté

### Recommandations post-développement

#### Sécurité
1. **Audit de sécurité complet** avec des outils comme OWASP ZAP
2. **Tests de pénétration** par un expert en sécurité
3. **Revue de code** par une équipe senior
4. **Monitoring de sécurité** en production

#### Performance
1. **Tests de charge** avec des outils comme Artillery ou k6
2. **Optimisation des requêtes** base de données
3. **Mise en place d'un CDN** pour les images
4. **Cache Redis** pour les données fréquemment consultées

#### Qualité
1. **Augmentation de la couverture de tests** (objectif 80%+)
2. **Tests d'intégration** complets
3. **Tests end-to-end** avec Playwright ou Cypress
4. **Monitoring applicatif** avec Sentry ou similaire

#### Conformité
1. **RGPD**: Gestion des données personnelles
2. **Accessibilité**: Tests WCAG 2.1 AA
3. **SEO**: Optimisation pour les moteurs de recherche

## 📄 Licence

Ce projet respecte les droits d'auteur et utilise uniquement des dépendances open-source compatibles. Aucun code propriétaire n'a été utilisé.

## 🤝 Support

Pour toute question technique ou fonctionnelle, veuillez consulter la documentation API disponible à `/api/docs` une fois le serveur lancé.

## 🆕 Nouveautés

### Migration vers MySQL
- Configuration TypeORM adaptée pour MySQL
- Scripts de création et de seed pour MySQL
- Optimisations spécifiques à MySQL

### Page "Devenir Propriétaire"
- Interface complète pour attirer les propriétaires
- Calculateur de revenus interactif
- Témoignages et guide d'inscription
- Design moderne et engageant
