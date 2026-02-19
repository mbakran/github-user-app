import React from "react";
import SearchForm from "./SearchForm/Searchform";
import UserDetails from "./UserDetails/UserDetails";

class App extends React.Component {
  state = {
    username: "",
    user: null,
    repos: [],
    loading: false,
    error: "",
  };

  handleUsernameChange = (value) => {
    this.setState({ username: value });
  };

  fetchData = async () => {
    const username = this.state.username.trim();
    if (!username) {
      this.setState({ error: "Unesi GitHub korisničko ime." });
      return;
    }

    this.setState({ loading: true, error: "", user: null, repos: [] });

    try {
      const userRes = await fetch(`https://api.github.com/users/${username}`);
      if (!userRes.ok) throw new Error("Korisnik nije pronađen.");
      const user = await userRes.json();

      const repoRes = await fetch(
        `https://api.github.com/users/${username}/repos`,
      );
      if (!repoRes.ok) throw new Error("Ne mogu dohvatiti repozitorije.");
      const repos = await repoRes.json();

      this.setState({ user, repos, loading: false });
    } catch (e) {
      this.setState({ error: e.message, loading: false });
    }
  };

  reset = () => {
    this.setState({
      username: "",
      user: null,
      repos: [],
      loading: false,
      error: "",
    });
  };

  render() {
    const { username, user, repos, loading, error } = this.state;

    return (
      <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "Arial" }}>
        {!user && (
          <SearchForm
            username={username}
            onUsernameChange={this.handleUsernameChange}
            onSearch={this.fetchData}
            loading={loading}
            error={error}
          />
        )}

        {user && <UserDetails user={user} repos={repos} onReset={this.reset} />}

        {loading && <p>Učitavanje...</p>}
      </div>
    );
  }
}

export default App;
