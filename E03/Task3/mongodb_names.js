import 'dotenv/config'
import mongoose from 'mongoose'
import yargs from 'yargs'
import { hideBin } from 'yargs/helpers'
import Name from './models/Name.js'

// CLI 
const argv = yargs(hideBin(process.argv))
  .command('add <firstname> <lastname>', 'Add a new name')
  .command('list', 'List all names')
  .demandCommand(0) 
  .help()
  .strict()
  .argv

async function connect() {
  if (!process.env.MONGO_URI) {
    console.error('ERROR: MONGO_URI is missing. Add it to your .env file.')
    process.exit(1)
  }
  await mongoose.connect(process.env.MONGO_URI)
}

async function listNames() {
  const names = await Name.find({}).sort({ createdAt: -1 }).exec()

  if (names.length === 0) {
    console.log('No names found.')
    return
  }

  console.log('Names in database:')
  for (const n of names) {
    console.log(`- ${n.firstname} ${n.lastname}`)
  }
}

async function addName(firstname, lastname) {
  const saved = await Name.create({ firstname, lastname })
  console.log('Name saved!')
  console.log(`- ${saved.firstname} ${saved.lastname}`)
}

async function main() {
  await connect()

  try {
    const command = argv._[0]

    
    if (!command || command === 'list') {
      await listNames()
      return
    }

    
    if (command === 'add') {
      await addName(argv.firstname, argv.lastname)
      return
    }

    console.log('Unknown command. Use:')
    console.log('  node mongodb_names.js')
    console.log('  node mongodb_names.js list')
    console.log('  node mongodb_names.js add Firstname Lastname')
  } catch (error) {
    console.error('Error:', error.message)
  } finally {
    await mongoose.connection.close()
  }
}

main()
