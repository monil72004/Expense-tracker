const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

async function startServer() {
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  
  process.env.MONGODB_URI = uri;
  process.env.PORT = 5000;
  
  console.log(`Mock MongoDB server started at ${uri}`);
  
  // Now require and start the server
  require('./server');
}

startServer().catch(err => {
  console.error('Failed to start mock MongoDB server:', err);
  process.exit(1);
});
