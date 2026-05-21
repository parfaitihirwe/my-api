import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
  title:     { type: String, required: true, trim: true, maxlength: 200 },
  slug:      {
    type: String, required: true, unique: true, lowercase: true,
    match: [/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers and dashes'],
  },
  content:   { type: String, required: true },
  cover:     { type: String, default: '' },
  tags:      [{ type: String }],
  published: { type: Boolean, default: false },
}, { timestamps: true });

export const Blog = mongoose.model('Blog', blogSchema);