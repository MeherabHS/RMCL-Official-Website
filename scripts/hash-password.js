const bcrypt = require('bcryptjs')
const readline = require('readline')

const BCRYPT_ROUNDS = 12

function getPassword() {
  const cliPassword = process.argv.slice(2).join(' ').trim()
  if (cliPassword) return Promise.resolve(cliPassword)
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    })
    rl.question('Enter password to hash: ', (answer) => {
      rl.close()
      resolve(answer.trim())
    })
  })
}

async function run() {
  const password = await getPassword()
  if (!password) {
    console.error('Password is required.')
    process.exit(1)
  }
  const hash = bcrypt.hashSync(password, BCRYPT_ROUNDS)
  console.log(`ADMIN_PASSWORD_HASH=${hash}`)
}

run().catch(() => {
  console.error('Failed to generate hash.')
  process.exit(1)
})
