import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'El título es requerido'],
    trim: true,
    minlength: [3, 'El título debe tener al menos 3 caracteres'],
    maxlength: [200, 'El título no puede exceder 200 caracteres'],
  },
  category: {
    type: String,
    required: [true, 'La categoría es requerida'],
    enum: ['opinion-general', 'deportes', 'tecnologia', 'entretenimiento', 'politica', 'otro'],
    default: 'opinion',
  },
  content: {
    type: String,
    required: [true, 'El contenido es requerido'],
    minlength: [10, 'El contenido debe tener al menos 10 caracteres'],
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Post', postSchema);
