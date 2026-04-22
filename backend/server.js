import { createHash, randomUUID } from 'node:crypto'
import { promises as fs } from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { MongoClient } from 'mongodb'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const envPath = path.join(__dirname, '..', '.env')
const seedPath = path.join(__dirname, 'data', 'db.json')

const loadEnvFile = async () => {
  try {
    const content = await fs.readFile(envPath, 'utf8')

    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim()

      if (!trimmed || trimmed.startsWith('#')) {
        continue
      }

      const separatorIndex = trimmed.indexOf('=')

      if (separatorIndex === -1) {
        continue
      }

      const key = trimmed.slice(0, separatorIndex).trim()
      const value = trimmed.slice(separatorIndex + 1).trim().replace(/^['"]|['"]$/g, '')

      if (key && !process.env[key]) {
        process.env[key] = value
      }
    }
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw error
    }
  }
}

await loadEnvFile()

const port = Number(process.env.PORT || 4000)
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017'
const dbName = process.env.MONGODB_DB_NAME || 'alumni_portal'

const client = new MongoClient(mongoUri)
let database

const json = (response, statusCode, payload) => {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  })
  response.end(JSON.stringify(payload))
}

const parseBody = (request) =>
  new Promise((resolve, reject) => {
    let body = ''

    request.on('data', (chunk) => {
      body += chunk
    })

    request.on('end', () => {
      if (!body) {
        resolve({})
        return
      }

      try {
        resolve(JSON.parse(body))
      } catch (error) {
        reject(error)
      }
    })

    request.on('error', reject)
  })

const hashPassword = (password) => createHash('sha256').update(password).digest('hex')

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const getCollections = () => ({
  overview: database.collection('overview'),
  users: database.collection('users'),
  alumni: database.collection('alumni'),
  stories: database.collection('stories'),
  contactMessages: database.collection('contactMessages'),
  subscribers: database.collection('subscribers'),
})

const seedDatabaseIfEmpty = async () => {
  const store = getCollections()
  const existingUsers = await store.users.countDocuments()

  if (existingUsers > 0) {
    return
  }

  const rawSeed = await fs.readFile(seedPath, 'utf8')
  const seed = JSON.parse(rawSeed)

  if (seed.overview) {
    await store.overview.insertOne(seed.overview)
  }

  if (seed.users?.length) {
    await store.users.insertMany(seed.users)
  }

  if (seed.alumni?.length) {
    await store.alumni.insertMany(seed.alumni)
  }

  if (seed.stories?.length) {
    await store.stories.insertMany(seed.stories)
  }

  if (seed.contactMessages?.length) {
    await store.contactMessages.insertMany(seed.contactMessages)
  }

  if (seed.subscribers?.length) {
    await store.subscribers.insertMany(seed.subscribers)
  }
}

const prepareDatabase = async () => {
  await client.connect()
  database = client.db(dbName)

  const store = getCollections()

  await store.users.createIndex({ email: 1 }, { unique: true })
  await store.subscribers.createIndex({ email: 1 }, { unique: true })
  await store.alumni.createIndex({
    firstName: 'text',
    lastName: 'text',
    department: 'text',
    currentCompany: 'text',
    currentRole: 'text',
    location: 'text',
    expertise: 'text',
  })

  await seedDatabaseIfEmpty()
}

await prepareDatabase()

const server = http.createServer(async (request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`)

  if (request.method === 'OPTIONS') {
    json(response, 204, {})
    return
  }

  try {
    const store = getCollections()

    if (request.method === 'GET' && requestUrl.pathname === '/api/health') {
      json(response, 200, { status: 'ok', database: dbName })
      return
    }

    if (request.method === 'GET' && requestUrl.pathname === '/api/overview') {
      const overview = await store.overview.findOne({}, { projection: { _id: 0 } })

      json(response, 200, {
        stats: overview?.stats || [],
        chapterCities: overview?.chapterCities || [],
      })
      return
    }

    if (request.method === 'GET' && requestUrl.pathname === '/api/stories') {
      const stories = await store.stories.find({}, { projection: { _id: 0 } }).toArray()
      json(response, 200, { stories })
      return
    }

    if (request.method === 'GET' && requestUrl.pathname === '/api/alumni') {
      const query = requestUrl.searchParams.get('q')?.trim() || ''
      const department = requestUrl.searchParams.get('department')?.trim() || ''
      const graduationYear = requestUrl.searchParams.get('graduationYear')?.trim() || ''
      const filters = []

      if (query) {
        const expression = new RegExp(escapeRegExp(query), 'i')
        filters.push({
          $or: [
            { firstName: expression },
            { lastName: expression },
            { department: expression },
            { currentCompany: expression },
            { currentRole: expression },
            { location: expression },
            { expertise: expression },
          ],
        })
      }

      if (department) {
        filters.push({ department: new RegExp(escapeRegExp(department), 'i') })
      }

      if (graduationYear) {
        filters.push({ graduationYear })
      }

      const alumni = await store.alumni
        .find(filters.length ? { $and: filters } : {}, { projection: { _id: 0 } })
        .sort({ graduationYear: -1, firstName: 1 })
        .toArray()

      json(response, 200, { alumni })
      return
    }

    if (request.method === 'POST' && requestUrl.pathname === '/api/contact') {
      const body = await parseBody(request)

      if (!body.name || !body.email || !body.message) {
        json(response, 400, { message: 'Please fill name, email, and message.' })
        return
      }

      await store.contactMessages.insertOne({
        id: randomUUID(),
        name: body.name.trim(),
        email: body.email.trim().toLowerCase(),
        message: body.message.trim(),
        createdAt: new Date().toISOString(),
      })

      json(response, 201, { message: 'Your message has been sent to the alumni office.' })
      return
    }

    if (request.method === 'POST' && requestUrl.pathname === '/api/subscribe') {
      const body = await parseBody(request)
      const email = body.email?.trim().toLowerCase()

      if (!email) {
        json(response, 400, { message: 'Please enter an email address.' })
        return
      }

      await store.subscribers.updateOne(
        { email },
        {
          $setOnInsert: {
            id: randomUUID(),
            email,
            createdAt: new Date().toISOString(),
          },
        },
        { upsert: true }
      )

      json(response, 201, { message: 'You are subscribed for alumni updates.' })
      return
    }

    if (request.method === 'POST' && requestUrl.pathname === '/api/auth/register') {
      const body = await parseBody(request)
      const requiredFields = [
        'firstName',
        'lastName',
        'email',
        'department',
        'graduationYear',
        'currentCompany',
        'password',
      ]
      const missingField = requiredFields.find((field) => !body[field])

      if (missingField) {
        json(response, 400, { message: `Missing required field: ${missingField}` })
        return
      }

      if (String(body.password).length < 6) {
        json(response, 400, { message: 'Password must be at least 6 characters long.' })
        return
      }

      const email = body.email.trim().toLowerCase()
      const existingUser = await store.users.findOne({ email })

      if (existingUser) {
        json(response, 409, { message: 'An account with this email already exists.' })
        return
      }

      const user = {
        id: randomUUID(),
        firstName: body.firstName.trim(),
        lastName: body.lastName.trim(),
        email,
        department: body.department.trim(),
        graduationYear: String(body.graduationYear).trim(),
        currentCompany: body.currentCompany.trim(),
        passwordHash: hashPassword(body.password),
        createdAt: new Date().toISOString(),
      }

      await store.users.insertOne(user)
      await store.alumni.insertOne({
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        department: user.department,
        graduationYear: user.graduationYear,
        currentCompany: user.currentCompany,
        currentRole: 'Registered Alumni',
        location: 'To be updated',
        expertise: 'Community Member',
      })

      json(response, 201, { message: 'Registration successful. You can now log in.' })
      return
    }

    if (request.method === 'POST' && requestUrl.pathname === '/api/auth/login') {
      const body = await parseBody(request)
      const email = body.email?.trim().toLowerCase()
      const password = body.password || ''
      const user = await store.users.findOne({ email })

      if (!user || user.passwordHash !== hashPassword(password)) {
        json(response, 401, { message: 'Invalid email or password.' })
        return
      }

      json(response, 200, {
        message: 'Login successful.',
        user: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
        },
      })
      return
    }

    json(response, 404, { message: 'Route not found.' })
  } catch (error) {
    if (error.code === 11000) {
      json(response, 409, { message: 'This record already exists.' })
      return
    }

    json(response, 500, { message: 'Server error.', detail: error.message })
  }
})

server.listen(port, () => {
  console.log(`Alumni backend running on http://localhost:${port}`)
  console.log(`Connected to MongoDB database "${dbName}"`)
})
