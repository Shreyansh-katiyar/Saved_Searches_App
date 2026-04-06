import { useEffect, useState } from 'react';
import SavedSearchForm from './components/SavedSearchForm.jsx';
import SavedSearchList from './components/SavedSearchList.jsx';
import { createSavedSearch, fetchSavedSearches, runSavedSearch } from './api/savedSearchApi.js';

function App() {
  const [savedSearches, setSavedSearches] = useState([]);
  const [currentSearch, setCurrentSearch] = useState(null);
  const [status, setStatus] = useState('Loading saved searches...');
  const [error, setError] = useState(null);

  const loadSavedSearches = async () => {
    setError(null);
    setStatus('Loading saved searches...');
    try {
      const items = await fetchSavedSearches();
      setSavedSearches(items);
      setStatus(items.length === 0 ? 'No saved searches yet.' : 'Saved searches loaded.');
    } catch (err) {
      setError(err.message || 'Unable to load saved searches.');
      setStatus('Failed to load saved searches.');
    }
  };

  useEffect(() => {
    loadSavedSearches();
  }, []);

  const handleSave = async (payload) => {
    setError(null);
    try {
      await createSavedSearch(payload);
      await loadSavedSearches();
    } catch (err) {
      setError(err.message || 'Could not save search.');
    }
  };

  const handleRun = async (search) => {
    setError(null);
    setStatus(`Replaying saved search: ${search.label}`);
    try {
      const result = await runSavedSearch(search._id);
      setCurrentSearch({ label: search.label, queryParams: result.query_params });
      setStatus(`Search replayed: ${search.label}`);
    } catch (err) {
      setError(err.message || 'Unable to replay search.');
      setStatus('Failed to replay search.');
    }
  };

  return (
    <div className="app-shell">
      <header>
        <h1>Saved Searches</h1>
        <p>Save your current search filters and rerun them with one click.</p>
      </header>

      <main>
        <section className="panel">
          <h2>Save a Search</h2>
          <SavedSearchForm onSave={handleSave} />
        </section>

        <section className="panel">
          <h2>Saved Searches</h2>
          <SavedSearchList
            savedSearches={savedSearches}
            onRun={handleRun}
          />
          <div className="status-row">
            <span>{status}</span>
            {error && <span className="error">{error}</span>}
          </div>
        </section>

        {currentSearch && (
          <section className="panel">
            <h2>Replay Result</h2>
            <div className="replay-card">
              <strong>{currentSearch.label}</strong>
              <pre>{JSON.stringify(currentSearch.queryParams, null, 2)}</pre>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
