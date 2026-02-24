import express from 'express';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// GET /api/users/me → Ver perfil propio
router.get('/me', protect, async (req, res) => {
  try {
    // req.user.id viene del middleware protect
    const user = await User.findById(req.user.id).select('-password');

    if (!user) {
      return res.status(404).json({ success: false, message: 'Usuario no encontrado' });
    }

    res.json({
      success: true,
      data: {
        _id: user._id,
        username: user.username,
        email: user.email,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al obtener perfil' });
  }
});

// PUT /api/users/me → Editar perfil
router.put('/me', protect, async (req, res) => {
  try {
    const { username, email } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'Usuario no encontrado' });
    }

    // Validaciones básicas
    if (username) {
      if (username.length < 3) {
        return res.status(400).json({ success: false, message: 'Username muy corto' });
      }
      user.username = username.toLowerCase().trim();
    }

    if (email) {
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        return res.status(400).json({ success: false, message: 'Correo inválido' });
      }
      user.email = email.toLowerCase().trim();
    }

    await user.save();

    res.json({
      success: true,
      data: {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
      message: 'Perfil actualizado correctamente',
    });
  } catch (error) {
    // Manejo de duplicados 
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'El username o email ya está en uso',
      });
    }
    res.status(500).json({ success: false, message: 'Error al actualizar perfil' });
  }
});

// PUT /api/users/me/password → Cambiar contraseña
router.put('/me/password', protect, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Debe ingresar la contraseña actual y la nueva',
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'La nueva contraseña debe tener al menos 6 caracteres',
      });
    }

    // Buscar usuario con password incluida
    const user = await User.findById(req.user.id).select('+password');

    if (!user) {
      return res.status(404).json({ success: false, message: 'Usuario no encontrado' });
    }

    // Verificar contraseña actual
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'La contraseña actual es incorrecta',
      });
    }

    // Asignar nueva contraseña
    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Contraseña cambiada correctamente',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al cambiar contraseña' });
  }
});

export default router;