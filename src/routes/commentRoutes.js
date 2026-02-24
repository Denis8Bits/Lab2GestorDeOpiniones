import express from 'express';
import Comment from '../models/Comment.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Crear comentario
router.post('/', protect, async (req, res) => {
  try {
    const { content, post } = req.body;

    if (!content || !post) {
      return res.status(400).json({ success: false, message: 'Faltan campos: content y post (ID)' });
    }

    const comment = await Comment.create({
      content,
      post,
      author: req.user.id,
    });

    res.status(201).json({ success: true, data: comment });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al crear comentario', error: error.message });
  }
});

// Obtener comentarios de una publicación
router.get('/post/:postId', async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate('author', 'username')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: comments.length, data: comments });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al obtener comentarios' });
  }
});

// Editar comentario
router.put('/:id', protect, async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ success: false, message: 'El contenido es obligatorio' });
    }

    const comment = await Comment.findById(req.params.id);

    if (!comment) return res.status(404).json({ success: false, message: 'Comentario no encontrado' });

    if (comment.author.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'No tienes permiso para editar este comentario' });
    }

    comment.content = content;
    await comment.save();

    res.json({ success: true, data: comment, message: 'Comentario actualizado' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al actualizar comentario' });
  }
});

// Eliminar comentario
router.delete('/:id', protect, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) return res.status(404).json({ success: false, message: 'Comentario no encontrado' });

    if (comment.author.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'No tienes permiso para eliminar este comentario' });
    }

    await comment.deleteOne();

    res.json({ success: true, message: 'Comentario eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al eliminar comentario' });
  }
});

export default router;