/* eslint-disable no-console */
const path = require('path')
const fs = require('fs')
const dotenv = require('dotenv')
const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

// Load env from repo .env if present
const envPath = path.resolve(__dirname, '../.env')
if (fs.existsSync(envPath)) dotenv.config({ path: envPath })
else dotenv.config()

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set. Create gaming-platform/.env first.')
  process.exit(1)
}

const prisma = new PrismaClient()

async function main() {
  const email = process.env.SEED_EMAIL || 'player@gp.dev'
  const username = process.env.SEED_USERNAME || 'player'
  const password = process.env.SEED_PASSWORD || 'Password123!'
  const name = process.env.SEED_NAME || 'Player One'

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    console.log(`User already exists: ${email}`)
    return
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({
    data: {
      email,
      username,
      name,
      passwordHash,
      statistics: { create: {} },
    },
    select: { id: true, email: true, username: true, role: true },
  })
  console.log('Seeded user:', user)
  console.log('Credentials:')
  console.log(`  Email: ${email}`)
  console.log(`  Password: ${password}`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

