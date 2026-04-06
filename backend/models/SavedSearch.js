import mongoose from 'mongoose';

const SavedSearchSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true,
  },
  label: {
    type: String,
    required: true,
    trim: true,
  },
  queryParams: {
    type: Object,
    required: true,
    default: {},
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const SavedSearch = mongoose.model('SavedSearch', SavedSearchSchema);
export default SavedSearch;
