#!/bin/bash

# Script de démarrage rapide pour Mately Task Manager
# Usage: ./start.sh

echo "🚀 Démarrage de Mately Task Manager"
echo ""

# Couleurs
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Vérification de Node.js
if ! command -v node &> /dev/null
then
    echo -e "${RED}❌ Node.js n'est pas installé${NC}"
    echo "Installez Node.js depuis https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✅ Node.js détecté: $(node -v)${NC}"

# Vérification de MongoDB
if ! command -v mongod &> /dev/null
then
    echo -e "${RED}⚠️  MongoDB n'est pas installé ou pas dans le PATH${NC}"
    echo "Installez MongoDB depuis https://www.mongodb.com/try/download/community"
    echo "Ou utilisez MongoDB Atlas (cloud)"
fi

echo ""
echo -e "${BLUE}📦 Installation des dépendances...${NC}"

# Backend
echo ""
echo "Backend..."
cd backend
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "✅ Dépendances backend déjà installées"
fi

# Frontend
echo ""
echo "Frontend..."
cd ../frontend
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "✅ Dépendances frontend déjà installées"
fi

cd ..

echo ""
echo -e "${GREEN}✅ Installation terminée !${NC}"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "${BLUE}📖 Instructions de démarrage :${NC}"
echo ""
echo "1️⃣  Démarrer MongoDB (si local) :"
echo "   macOS/Linux: mongod"
echo "   Windows: Démarrer le service MongoDB"
echo ""
echo "2️⃣  Démarrer le backend (dans un terminal) :"
echo "   cd backend && npm run dev"
echo ""
echo "3️⃣  Démarrer le frontend (dans un autre terminal) :"
echo "   cd frontend && npm start"
echo ""
echo "4️⃣  Scanner le QR code avec Expo Go sur votre téléphone"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "${GREEN}🎉 Prêt à développer !${NC}"
