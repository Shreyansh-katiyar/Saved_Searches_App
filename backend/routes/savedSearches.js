import express from 'express';
import SavedSearch from '../models/SavedSearch.js';

const router = express.Router();
const MAX_SAVED_SEARCHES = 20;

const getUserId = () => process.env.USER_ID || 'default-user';

router.get('/', async (req, res) => {
  const userId = getUserId();
  const savedSearches = await SavedSearch.find({ userId }).sort({ createdAt: -1 });
  res.json(savedSearches);
});

router.post('/', async (req, res) => {
  const userId = getUserId();
  const { label, query_params = {} } = req.body;

  if (!label || typeof label !== 'string' || !label.trim()) {
    return res.status(400).json({ error: 'Label is required.' });
  }

  if (typeof query_params !== 'object' || Array.isArray(query_params)) {
    return res.status(400).json({ error: 'query_params must be an object.' });
  }

  const count = await SavedSearch.countDocuments({ userId });
  if (count >= MAX_SAVED_SEARCHES) {
    return res.status(400).json({ error: `Maximum of ${MAX_SAVED_SEARCHES} saved searches reached.` });
  }

  const savedSearch = new SavedSearch({ userId, label: label.trim(), queryParams: query_params });
  await savedSearch.save();
  res.status(201).json(savedSearch);
});

router.post('/:id/run', async (req, res) => {
  const userId = getUserId();
  const { id } = req.params;
  const savedSearch = await SavedSearch.findOne({ _id: id, userId });

  if (!savedSearch) {
    return res.status(404).json({ error: 'Saved search not found.' });
  }

  res.json({ message: 'Search replayed successfully.', query_params: savedSearch.queryParams });
});

export default router;
