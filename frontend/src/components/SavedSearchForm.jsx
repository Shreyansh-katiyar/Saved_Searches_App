import { useState } from 'react';

const initialState = {
  label: '',
  keywords: '',
  location: '',
  category: '',
};

function SavedSearchForm({ onSave }) {
  const [form, setForm] = useState(initialState);
  const [saving, setSaving] = useState(false);
  const [validationError, setValidationError] = useState(null);

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setValidationError(null);

    if (!form.label.trim()) {
      setValidationError('Label is required.');
      return;
    }

    const payload = {
      label: form.label.trim(),
      query_params: {
        keywords: form.keywords.trim(),
        location: form.location.trim(),
        category: form.category.trim(),
      },
    };

    try {
      setSaving(true);
      await onSave(payload);
      setForm(initialState);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="saved-search-form" onSubmit={handleSubmit}>
      <label>
        Label
        <input
          type="text"
          value={form.label}
          onChange={update('label')}
          placeholder="e.g. Python jobs in Bangalore"
          required
        />
      </label>

      <label>
        Keywords
        <input
          type="text"
          value={form.keywords}
          onChange={update('keywords')}
          placeholder="e.g. Python, frontend"
        />
      </label>

      <label>
        Location
        <input
          type="text"
          value={form.location}
          onChange={update('location')}
          placeholder="e.g. Bangalore"
        />
      </label>

      <label>
        Category
        <input
          type="text"
          value={form.category}
          onChange={update('category')}
          placeholder="e.g. Software Development"
        />
      </label>

      {validationError && <p className="validation-error">{validationError}</p>}

      <button type="submit" disabled={saving}>
        {saving ? 'Saving...' : 'Save Search'}
      </button>
    </form>
  );
}

export default SavedSearchForm;
