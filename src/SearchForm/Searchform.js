import React from "react";
import PropTypes from "prop-types";

function SearchForm({ username, onUsernameChange, onSearch, loading, error }) {
  const onSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form onSubmit={onSubmit}>
      <h2>GitHub user search</h2>

      <input
        value={username}
        onChange={(e) => onUsernameChange(e.target.value)}
        placeholder="npr. facebook"
      />
      <button type="submit" disabled={loading} style={{ marginLeft: 8 }}>
        Search
      </button>

      {error && <p style={{ color: "crimson" }}>{error}</p>}
    </form>
  );
}

SearchForm.propTypes = {
  username: PropTypes.string.isRequired,
  onUsernameChange: PropTypes.func.isRequired,
  onSearch: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string.isRequired,
};

export default SearchForm;
