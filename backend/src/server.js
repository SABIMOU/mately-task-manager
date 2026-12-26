require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mately-tasks';

async function main() {
  await mongoose.connect(MONGODB_URI);
  const server = app.listen(PORT, () => {
    console.log(`API disponible sur http://localhost:${PORT}/api`);
  });

  const arreter = () => server.close(() => mongoose.disconnect().then(() => process.exit(0)));
  process.once('SIGINT', arreter);
  process.once('SIGTERM', arreter);
}

main().catch((error) => {
  console.error('Démarrage impossible :', error.message);
  process.exit(1);
});
