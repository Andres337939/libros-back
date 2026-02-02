const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    author: {
      type: String,
      required: true,
      trim: true
    },

    year: {
      type: Number,
      required: true
    },

    pages: {
      type: Number,
      min: 1,
      default: null
    },

    genre: {
      type: String,
      trim: true,
      default: 'General'
    },

    image: {
      type: String,
      default: null
    },

    status: {
      type: String,
      enum: ['disponible', 'reservado', 'prestado'],
      default: 'disponible'
    },
    
    id_usuario: {
      type: String,
      default: null
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
