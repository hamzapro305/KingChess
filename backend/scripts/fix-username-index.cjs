// Run from backend with: npm run migrate:username-index
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('node:fs');
const path = require('node:path');

async function main() {
  const env = dotenv.parse(fs.readFileSync(path.join(__dirname, '../.env')));
  await mongoose.connect(process.env.MONGODB_URI || env.MONGODB_URI);
  try {
    const users = mongoose.connection.collection('users');
    const indexes = await users.indexes();
    const index = indexes.find(item => Object.keys(item.key).length === 1 && item.key.username === 1);
    if (index?.unique && index.sparse) {
      console.log('Username index is already unique and sparse.');
      return;
    }
    // Build the replacement before removing the old constraint.
    await users.createIndex({ username: 1 }, { name: 'username_unique_sparse', unique: true, sparse: true });
    if (index) await users.dropIndex(index.name);
    console.log('Updated username index: accounts may omit usernames; supplied usernames remain unique.');
  } finally {
    await mongoose.disconnect();
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
