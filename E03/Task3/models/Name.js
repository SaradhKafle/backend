import { Schema, model } from 'mongoose'

const nameSchema = new Schema(
  {
    firstname: { type: String, required: true, trim: true },
    lastname: { type: String, required: true, trim: true }
  },
  { timestamps: true }
)

export default model('Name', nameSchema)
