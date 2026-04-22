import mongoose from 'mongoose'

const albumSchema = new mongoose.Schema({
  title:       { type: String, required: [true, 'Album must have a title'] },
  artist:      { type: String, required: [true, 'Album must have an artist'] },
  releaseYear: { type: Number, required: [true, 'Album must have a release year'] },
  genre:       { type: String },
  label:       { type: String },
  createdBy:   { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
})

export default mongoose.model('Album', albumSchema)