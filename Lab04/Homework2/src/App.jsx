import { useState } from 'react';

const numberFormat = new Intl.NumberFormat('en-US');

export default function App() {
  const [username, setUsername] = useState('');
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSearch(event) {
    event.preventDefault();
    const requestedUsername = username.trim();

    if (!requestedUsername) {
      setProfile(null);
      setError('Enter a GitHub username to search.');
      return;
    }

    setIsLoading(true);
    setError('');
    setProfile(null);

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(requestedUsername)}`,
        { headers: { Accept: 'application/vnd.github+json' } },
      );

      if (response.status === 404) {
        setError('User not found. Check the username and try again.');
        return;
      }

      if (response.status === 403 || response.status === 429) {
        setError('GitHub rate limit reached. Please try again later.');
        return;
      }

      if (!response.ok) {
        setError('GitHub could not load this profile. Please try again.');
        return;
      }

      const data = await response.json();
      setProfile({
        login: data.login || requestedUsername,
        name: data.name,
        bio: data.bio,
        avatarUrl: data.avatar_url,
        followers: Number.isFinite(data.followers) ? data.followers : 0,
        publicRepos: Number.isFinite(data.public_repos) ? data.public_repos : 0,
      });
    } catch {
      setError('Could not connect to GitHub. Check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="page-shell">
      <section className="lookup-section" aria-labelledby="page-title">
        <h1 id="page-title">GitHub Profile Lookup</h1>

        <form className="search-form" onSubmit={handleSearch} aria-busy={isLoading}>
          <label htmlFor="github-username">GitHub username</label>
          <div className="search-controls">
            <input
              id="github-username"
              type="text"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck="false"
              placeholder="Enter a username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
            <button type="submit" disabled={isLoading}>
              {isLoading && <span className="spinner" aria-hidden="true" />}
              {isLoading ? 'Searching' : 'Search'}
            </button>
          </div>
        </form>

        <section className="result-panel" aria-live="polite" aria-atomic="true">
          {isLoading ? (
            <p className="status-message" role="status">Searching GitHub…</p>
          ) : error ? (
            <p className="error-message" role="status">{error}</p>
          ) : profile ? (
            <article className="profile-card">
              <div className="profile-heading">
                <img className="avatar" src={profile.avatarUrl} alt={`${profile.login}'s avatar`} />
                <div>
                  <h2>{profile.name?.trim() || profile.login}</h2>
                  <p className="login">@{profile.login}</p>
                </div>
              </div>

              {profile.bio?.trim() && <p className="bio">{profile.bio}</p>}

              <div className="stats">
                <p><strong>{numberFormat.format(profile.followers)}</strong><span>Followers</span></p>
                <p><strong>{numberFormat.format(profile.publicRepos)}</strong><span>Public repos</span></p>
              </div>
            </article>
          ) : (
            <p className="empty-message">Enter a username and select Search.</p>
          )}
        </section>
      </section>
    </main>
  );
}
