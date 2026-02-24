import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Nombre de usuario requerido'],
    unique: true,
    trim: true,
    lowercase: true,
    minlength: [3, 'Mínimo 3 caracteres'],
  },
  email: {
    type: String,
    required: [true, 'Correo requerido'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Correo inválido'],
  },
  password: {
    type: String,
    required: [true, 'Contraseña requerida'],
    minlength: [6, 'Mínimo 6 caracteres'],
    select: false,
  },
}, {
  timestamps: true,
});

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model('User', userSchema);