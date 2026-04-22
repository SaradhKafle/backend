import mongoose from 'mongoose'
import supertest from 'supertest'
import { describe, test, beforeEach, afterAll, expect } from 'vitest'
import app from '../app.js'
import Album from '../models/Album.js'
import testAlbums from './data.json' assert { type: 'json' }

const api = supertest(app)

describe('Album API tests', () => {

  beforeEach(async () => {
    await Album.deleteMany({})
    await Album.create(testAlbums)
  })

  // Task 1 - GET endpoint
  describe('GET /api/albums', () => {
    test('albums are returned as JSON', async () => {
      await api
        .get('/api/albums')
        .expect(200)
        .expect('Content-Type', /application\/json/)
    })

    test('correct number of albums is returned', async () => {
      const response = await api.get('/api/albums')
      expect(response.body.pagination.totalAlbums).toBe(testAlbums.length)
    })
  })

  // Task 2 - POST endpoint
  describe('POST /api/albums', () => {
    test('a new album can be added', async () => {
      const newAlbum = {
        title: 'Kind of Blue',
        artist: 'Miles Davis',
        releaseYear: 1959,
        genre: 'Jazz',
        label: 'Columbia'
      }

      await api
        .post('/api/albums')
        .send(newAlbum)
        .expect(201)
        .expect('Content-Type', /application\/json/)

      const response = await api.get('/api/albums')
      expect(response.body.pagination.totalAlbums).toBe(testAlbums.length + 1)
    })

    test('newly added album has correct data', async () => {
      const newAlbum = {
        title: 'Kind of Blue',
        artist: 'Miles Davis',
        releaseYear: 1959,
        genre: 'Jazz',
        label: 'Columbia'
      }

      const response = await api
        .post('/api/albums')
        .send(newAlbum)
        .expect(201)

      expect(response.body.album.title).toBe(newAlbum.title)
      expect(response.body.album.artist).toBe(newAlbum.artist)
      expect(response.body.album.releaseYear).toBe(newAlbum.releaseYear)
    })
  })

  // Task 3 - DELETE endpoint
  describe('DELETE /api/albums/:id', () => {
    test('an album can be deleted', async () => {
      const getResponse = await api.get('/api/albums')
      const albumToDelete = getResponse.body.albums[0]

      await api
        .delete(`/api/albums/${albumToDelete._id}`)
        .expect(200)

      const afterDelete = await api.get('/api/albums')
      expect(afterDelete.body.pagination.totalAlbums).toBe(testAlbums.length - 1)
    })

    test('deleted album is no longer in database', async () => {
      const getResponse = await api.get('/api/albums')
      const albumToDelete = getResponse.body.albums[0]

      await api.delete(`/api/albums/${albumToDelete._id}`)

      const afterDelete = await api.get('/api/albums')
      const titles = afterDelete.body.albums.map(a => a.title)
      expect(titles).not.toContain(albumToDelete.title)
    })

    test('deleting non-existent album returns 404', async () => {
      const fakeId = '000000000000000000000000'
      await api
        .delete(`/api/albums/${fakeId}`)
        .expect(404)
    })
  })

  afterAll(async () => {
    await mongoose.connection.close()
  })
})