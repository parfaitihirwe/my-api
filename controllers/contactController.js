import { Contact } from '../models/Contact.js';

export async function createContact(req, res) {
  const { name, email, subject, message } = req.body;
  await Contact.create({ name, email, subject, message });
  res.status(201).json({ message: 'Message received, thanks for reaching out.' });
}

export async function getAllContacts(req, res) {
  const { read, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (read !== undefined) filter.read = read === 'true';

  const skip = (Number(page) - 1) * Number(limit);
  const [contacts, total] = await Promise.all([
    Contact.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Contact.countDocuments(filter),
  ]);

  res.json({ data: contacts, page: Number(page), total });
}

export async function markAsRead(req, res) {
  const contact = await Contact.findByIdAndUpdate(
    req.params.id,
    { read: true },
    { new: true }
  );
  if (!contact) return res.status(404).json({ error: 'Message not found' });
  res.json(contact);
}

export async function deleteContact(req, res) {
  const contact = await Contact.findByIdAndDelete(req.params.id);
  if (!contact) return res.status(404).json({ error: 'Message not found' });
  res.json({ message: 'Deleted' });
}