import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const DATA_FILE = path.join(__dirname, '../data/albums.json')

// helpers
async function loadAlbums() {
  const data = await fs.readFile(DATA_FILE, 'utf8')
  return JSON.parse(data).albums
}

async function saveAlbums(albums) {
  await fs.writeFile(DATA_FILE, JSON.stringify({ albums }, null, 2))
}

// controllers
export async function getAllAlbums(req, res) {
  try {
    const albums = await loadAlbums()
    res.json(albums)
  } catch {
    res.status(500).json({ error: 'Failed to load albums' })
  }
}

export async function getAlbumById(req, res) {
  const albums = await loadAlbums()
  const album = albums.find(a => a.id === Number(req.params.id))

  if (!album) {
    return res.status(404).json({ error: 'Album not found' })
  }

  res.json(album)
}

export async function createAlbum(req, res) {
  const albums = await loadAlbums()

  const newAlbum = {
    id: albums.length ? Math.max(...albums.map(a => a.id)) + 1 : 1,
    ...req.body
  }

  albums.push(newAlbum)
  await saveAlbums(albums)

  res.status(201).json(newAlbum)
}

export async function updateAlbum(req, res) {
  const albums = await loadAlbums()
  const index = albums.findIndex(a => a.id === Number(req.params.id))

  if (index === -1) {
    return res.status(404).json({ error: 'Album not found' })
  }

  albums[index] = { ...albums[index], ...req.body }
  await saveAlbums(albums)

  res.json(albums[index])
}

export async function deleteAlbum(req, res) {
  let albums = await loadAlbums()
  albums = albums.filter(a => a.id !== Number(req.params.id))
  await saveAlbums(albums)

  res.status(204).end()
}
