import express from 'express';
import Post from '../models/Post.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Crear publicación
router.post('/', protect, async (req, res) => {
  try {
    const { title, category, content } = req.body;

    if (!title || !category || !content) {
      return res.status(400).json({
        success: false,
        message: 'Faltan campos requeridos: title, category, content'
      });
    }

    const post = await Post.create({
      title,
      category,
      content,
      author: req.user.id,
    });

    res.status(201).json({
      success: true,
      data: post,
    });
  } catch (error) {
    console.error('Error al crear publicación:', error);
    res.status(500).json({
      success: false,
      message: 'Error al crear publicación',
      error: error.message
    });
  }
});


// Obtener todas las publicaciones (público)
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('author', 'username email')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: posts.length, data: posts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al obtener publicaciones' });
  }
});

// Obtener una publicación por ID
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'username email');

    if (!post) {
      return res.status(404).json({ success: false, message: 'Publicación no encontrada' });
    }

    res.json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al obtener publicación' });
  }
});

// Actualizar publicación
router.put('/:id', protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Publicación no encontrada' });
    }

    // Solo el autor puede editar
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'No tienes permiso para editar esta publicación' });
    }

    const { title, category, content } = req.body;

    if (title) post.title = title;
    if (category) post.category = category;
    if (content) post.content = content;

    await post.save();

    res.json({
      success: true,
      data: post,
      message: 'Publicación actualizada correctamente',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al actualizar publicación' });
  }
});

// Eliminar publicación
router.delete('/:id', protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Publicación no encontrada' });
    }

    // Solo el autor puede eliminar
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'No tienes permiso para eliminar esta publicación' });
    }

    await post.deleteOne();

    res.json({ success: true, message: 'Publicación eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al eliminar publicación' });
  }
});

export default router;