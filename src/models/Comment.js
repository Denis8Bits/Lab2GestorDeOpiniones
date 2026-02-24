import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  content: {
    type: String,
    required: [true, 'El comentario no puede estar vacío'],
    trim: true,
    minlength: [1, 'El comentario debe tener al menos 1 carácter'],
    maxlength: [500, 'Máximo 500 caracteres'],
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post',
    required: true,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Comment', commentSchema);