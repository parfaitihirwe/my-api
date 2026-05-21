import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  name:    { type: String, required: true, trim: true, maxlength: 100 },
  email:   {
    type: String, required: true, lowercase: true, trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Invalid email'],
  },
  subject: { type: String, trim: true, maxlength: 200, default: '' },
  message: { type: String, required: true, maxlength: 5000 },
  read:    { type: Boolean, default: false },
}, { timestamps: true });

export const Contact = mongoose.model('Contact', contactSchema);