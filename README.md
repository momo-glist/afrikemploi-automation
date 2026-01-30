# AfrikEmploi – Employee Automation

Script d’automatisation pour la création massive d’employés AfrikEmploi à partir
d’un fichier Excel, avec génération automatique de mots de passe via IA locale
(Ollama / Gemma) et enregistrement sécurisé dans Supabase.

---

## 🚀 Fonctionnalités

- 📄 Lecture d’un fichier Excel (`.xlsx`)
- 👥 Création automatique d’employés
- 🔐 Génération de mots de passe par IA (Gemma via Ollama)
- 🔒 Hachage sécurisé des mots de passe (bcrypt)
- 🗄️ Enregistrement dans Supabase
- 🚫 Détection des doublons par matricule
- ⚙️ Compatible TypeScript + ES Modules

---

## 🧱 Stack technique

- **TypeScript**
- **Node.js (ESM)**
- **Supabase**
- **Ollama (Gemma 1B)**
- **xlsx**
- **bcrypt**
- **tsx**

---

## 📁 Structure du projet


.
├── createEmployee.ts
├── generateExcel.ts
├── employes.xlsx
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md


---

## ⚙️ Installation

```bash
npm install

Installer tsx si nécessaire :
npm install -D tsx

---

## 🔐 Configuration environnement (.env)

Créer un fichier .env à la racine :
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

---

## 🧪 Générer le fichier Excel

npx tsx generateExcel.ts

---

## ▶️ Exécuter l’automatisation

npx tsx createEmployee.ts

Le script:
- Lit employe.xls
- génère un mot de passe par employé
- hache les mot de passe
- crée l'employé dans la table employees

📌 Règles métier

- Tous les employés créés ont le rôle Employé
- Le matricule est unique
- Les mots de passe ne sont jamais stockés en clair

👤 Auteur

Projet réalisé par Mahamadou Sogodogo

🛡️ Sécurité

- Les clés Supabase utilisent la Service Role Key
- Le fichier .env est ignoré par Git
- Les mots de passe sont hachés avec bcrypt
