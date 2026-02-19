import React from "react";
import PropTypes from "prop-types";

function RepoList({ repos }) {
  if (!repos.length) return <p>Nema repozitorija.</p>;

  return (
    <ul>
      {repos.map((r) => (
        <li key={r.id}>{r.name}</li>
      ))}
    </ul>
  );
}

RepoList.propTypes = {
  repos: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default RepoList;
