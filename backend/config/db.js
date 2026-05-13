const mongoose = require('mongoose');
const dns = require('dns');

const connectDB = async () => {
  try {
    // Ensure env is loaded even if this module is imported directly (e.g. scripts/tests)
    require('dotenv').config();

    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error('MONGODB_URI is not set');
    }
    if (!uri.startsWith('mongodb+srv://')) {
      throw new Error('MONGODB_URI must start with mongodb+srv://');
    }

    // Workaround for environments where Windows can resolve SRV records but Node's DNS cannot
    // (e.g. corporate DNS refusing Node's SRV query path).
    const ensureSrvDnsWorks = async () => {
      const hostname = new URL(uri).hostname;
      const srvName = `_mongodb._tcp.${hostname}`;
      try {
        await dns.promises.resolveSrv(srvName);
        return;
      } catch (e) {
        if (e?.code !== 'ECONNREFUSED') throw e;
      }

      const servers = (process.env.MONGO_DNS_SERVERS || '1.1.1.1,1.0.0.1,8.8.8.8,8.8.4.4')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      dns.setServers(servers);
      await dns.promises.resolveSrv(srvName);
    };

    await ensureSrvDnsWorks();

    const conn = await mongoose.connect(uri);
    console.log('MongoDB connected: ' + conn.connection.host);
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
