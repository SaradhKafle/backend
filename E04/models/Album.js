import mongoose from 'mongoose'

const { Schema } = mongoose

export const ALLOWED_GENRES = [
  'Rock',
  'Pop',
  'Hip-Hop',
  'Jazz',
  'Classical',
  'Metal',
  'Electronic',
  'Folk',
  'Reggae',
  'Blues',
  'Country',
  'R&B',
  'Other',
]

const albumSchema = new Schema(
  {
    artist: {
      type: String,
      required: [true, 'Artist name is required'],
      trim: true,
      minlength: [3, 'Artist name must be at least 3 characters'],
      maxlength: [50, 'Artist name must be at most 50 characters'],
    },

    title: {
      type: String,
      required: [true, 'Album title is required'],
      trim: true,
      minlength: [3, 'Album title must be at least 3 characters'],
      maxlength: [50, 'Album title must be at most 50 characters'],
    },

    trackCount: {
      type: Number,
      required: [true, 'Track count is required'],
      min: [1, 'Track count must be greater than 0'],
      max: [100, 'Track count cannot exceed 100'],
    },

    releaseYear: {
      type: Number,
      required: [true, 'Release year is required'],
      min: [1900, 'Release year must be at least 1900'],
      validate: {
        validator: function (year) {
          const currentYear = new Date().getFullYear()
          return year <= currentYear
        },
        message: 'Release year cannot be in the future',
      },
    },

    genre: {
      type: String,
      required: [true, 'Genre is required'],
      enum: {
        values: ALLOWED_GENRES,
        message: '{VALUE} is not an accepted genre',
      },
    },

    
    artistTitle: {
      type: String,
      required: true,
      validate: {
        validator: async function (value) {
            const existing = await this.model('Album').findOne({
            artistTitle: value,
            _id: { $ne: this._id },
          })
          return !existing
        },
        message: 'An album with this artist and title already exists',
      },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
)


albumSchema.pre('validate', function (next) {
  const artistNorm = (this.artist || '').trim().toLowerCase()
  const titleNorm = (this.title || '').trim().toLowerCase()
  this.artistTitle = `${artistNorm}::${titleNorm}`
  next()
})


albumSchema.virtual('ageInYears').get(function () {
  const currentYear = new Date().getFullYear()
  return currentYear - this.releaseYear
})


albumSchema.methods.isClassic = function () {
  return this.ageInYears > 25
}


albumSchema.statics.findByGenre = function (genre) {
  return this.find({ genre })
}


albumSchema.index({ artistTitle: 1 }, { unique: true })

export default mongoose.model('Album', albumSchema)