function SavedSearchList({ savedSearches, onRun }) {
  if (!savedSearches.length) {
    return <p className="empty-state">No saved searches available.</p>;
  }

  return (
    <div className="saved-search-list">
      {savedSearches.map((search) => (
        <article key={search._id} className="saved-search-card">
          <div>
            <h3>{search.label}</h3>
            <div className="query-details">
              <small>Keywords: {search.queryParams.keywords || '—'}</small>
              <small>Location: {search.queryParams.location || '—'}</small>
              <small>Category: {search.queryParams.category || '—'}</small>
            </div>
          </div>
          <button onClick={() => onRun(search)}>Run</button>
        </article>
      ))}
    </div>
  );
}

export default SavedSearchList;
