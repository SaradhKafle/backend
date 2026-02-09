import { Schema, model } from 'mongoose'

const albumSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    artist: { type: String, required: true, trim: true },
    year: { type: Number, required: true }
  },
  { timestamps: true }
)

export default model('Album', albumSchema)
