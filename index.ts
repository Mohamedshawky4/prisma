import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { PrismaClient } from './generated/prisma/client.js';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL env var is required to start Prisma');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter, log: ['query', 'error'] });

async function main() {
  const user = await prisma.user.create({ data: { name: 'John Doe' } });
  console.log(user);
}

main()
  .catch(console.error)
  .finally(async () => prisma.$disconnect());
