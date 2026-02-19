import React from "react";
import PropTypes from "prop-types";
import RepoList from "../RepoList/RepoList";

function UserDetails({ user, repos, onReset }) {
  return (
    <div>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <img
          src={user.avatar_url}
          alt="avatar"
          width="80"
          height="80"
          style={{ borderRadius: "50%" }}
        />
        <h2>{user.name || user.login}</h2>
      </div>

      <p>
        <b>BIO:</b> {user.bio || "-"}
      </p>
      <p>
        <b>LOCATION:</b> {user.location || "-"}
      </p>

      <h3>REPOSITORIES:</h3>
      <RepoList repos={repos} />

      <button onClick={onReset} style={{ marginTop: 16 }}>
        Reset
      </button>
    </div>
  );
}

UserDetails.propTypes = {
  user: PropTypes.shape({
    avatar_url: PropTypes.string.isRequired,
    name: PropTypes.string,
    login: PropTypes.string,
    location: PropTypes.string,
    bio: PropTypes.string,
  }).isRequired,
  repos: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
    }),
  ).isRequired,
  onReset: PropTypes.func.isRequired,
};

export default UserDetails;
