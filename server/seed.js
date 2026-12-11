import 'dotenv/config';
import mongoose from 'mongoose';
import Provider from './models/Provider.js';
import { PROVIDERS } from './data/providers.js';

await mongoose.connect(process.env.MONGODB_URI);

await Provider.deleteMany({});

const workers = PROVIDERS.map(({ id, ...rest }) => rest);
await Provider.insertMany(workers);

console.log(`Seeded ${workers.length} providers`);
await mongoose.disconnect();
