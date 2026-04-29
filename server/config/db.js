const mongoose = require('mongoose');
const dns = require('dns');

// Some networks have broken SRV DNS resolution for MongoDB Atlas.
// Force stable public DNS resolvers before opening the DB connection.
const configuredResolvers = process.env.DNS_SERVERS
  ? process.env.DNS_SERVERS.split(',').map((item) => item.trim()).filter(Boolean)
  : ['8.8.8.8', '1.1.1.1'];

dns.setServers(configuredResolvers);

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
