const { MongoClient } = require('mongodb');

async function main() {
    // Adding authSource=admin
    const uri = 'mongodb://tushar:091204@localhost:27017/documind_dev?authSource=admin&authMechanism=SCRAM-SHA-256';
    const client = new MongoClient(uri);
    try {
        await client.connect();
        console.log('✅ Successfully connected to MongoDB with authSource=admin');
        const db = client.db('documind_dev');
        await db.collection('test').findOne({});
        console.log('✅ Successfully performed find operation');
    } catch (err) {
        console.error('❌ Connection failed:', err.message);
    } finally {
        await client.close();
    }
}

main();
