const { MongoClient } = require('mongodb');

async function check(uri) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 2000 });
    try {
        await client.connect();
        const db = client.db('documind_dev');
        await db.collection('test').findOne({});
        return true;
    } catch (err) {
        return false;
    } finally {
        await client.close();
    }
}

async function main() {
    const common = [
        'mongodb://localhost:27017/documind_dev',
        'mongodb://admin:admin@localhost:27017/documind_dev?authSource=admin',
        'mongodb://root:root@localhost:27017/documind_dev?authSource=admin',
        'mongodb://root:password@localhost:27017/documind_dev?authSource=admin',
        'mongodb://documind:documind@localhost:27017/documind_dev?authSource=documind_dev',
    ];

    for (const uri of common) {
        process.stdout.write(`Checking ${uri}... `);
        const ok = await check(uri);
        if (ok) {
            console.log('✅ SUCCESS');
            process.exit(0);
        } else {
            console.log('❌ FAILED');
        }
    }
    console.log('No common credentials worked.');
}

main();
