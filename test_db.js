import db from './lib/db.js'
await db.read()
console.log('LowDB works! Data:', db.data)
process.exit(0)
