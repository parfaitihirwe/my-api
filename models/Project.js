import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true, maxlength: 200 },
  description: { type: String, required: true },
  image:       { type: String, default: '' },
  liveUrl:     { type: String, default: '' },
  githubUrl:   { type: String, default: '' },
  techStack:   [{ type: String }],
  featured:    { type: Boolean, default: false },
}, { timestamps: true });

export const Project = mongoose.model('Project', projectSchema);