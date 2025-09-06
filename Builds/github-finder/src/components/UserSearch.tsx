import { useQuery } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { fetchGitHubUser } from '../api/github';
import UserCard from './UserCard';
import RecentSearches from './RecentSearches';
import { useDebounce } from 'use-debounce';
import { searchGitHubUser } from '../api/github';
import type { GitHubUser } from '../types';

const UserSearch = () => {
  const [username, setUsername] = useState('');
  const [submittedUsername, setSubmittedUsername] = useState('');
  const [recentUsers, setRecentUsers] = useState<string[]>(() => {
    const stored = localStorage.getItem('recentUsers');
    return stored ? JSON.parse(stored) : [];
  });

  const [debouncedUsername] = useDebounce(username, 400);

  const [suggestions, setSuggestions] = useState<GitHubUser[]>([]);

  // Query to fetch suggestions
  useEffect(() => {
    let cancelled = false;
    if (debouncedUsername.length > 1) {
      searchGitHubUser(debouncedUsername).then((users) => {
        if (!cancelled) setSuggestions(users);
      });
    } else {
      setSuggestions([]);
    }
    return () => {
      cancelled = true;
    };
  }, [debouncedUsername]);

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['user', setSubmittedUsername],
    queryFn: () => fetchGitHubUser(submittedUsername),
    enabled: !!submittedUsername,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) return;
    if (trimmed) {
      setSubmittedUsername(trimmed);
      setSubmittedUsername('');
      setRecentUsers((prev) =>
        [trimmed, ...prev.filter((user) => user !== trimmed)].slice(0, 5)
      );
    }
  };

  useEffect(() => {
    localStorage.setItem('recentUsers', JSON.stringify(recentUsers));
  }, [recentUsers]);

  return (
    <>
      <form className="form" onSubmit={handleSubmit}>
        <div className="drowdown-wrapper">
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => {
              const val = e.target.value;
              setUsername(val);
              setSubmittedUsername(val);
              setSuggestions([]);
            }}
          />
          {suggestions && setSuggestions?.length > 0 && (
            <ul className="suggestions">
              {suggestions.slice(0, 5).map((user: GitHubUser) => (
                <li
                  key={user.login}
                  onClick={() => {
                    setUsername(user.login);
                    setSubmittedUsername(user.login);
                    setSuggestions(
                      suggestions.filter((u) => u.login !== user.login)
                    );

                    if (submittedUsername !== user.login) {
                      setSubmittedUsername(user.login);
                    } else {
                      refetch();
                    }
                  }}
                >
                  <img
                    src={user.avatar_url}
                    alt={user.login}
                    className="avatar-xs"
                  />
                  {user.login}
                </li>
              ))}
            </ul>
          )}
        </div>
        <button type="submit" disabled={isLoading}>
          Search
        </button>
      </form>

      {isLoading && <p className="status">Loading...</p>}
      {error && <p className="status">Error: {error.message}</p>}
      {data && <UserCard user={data} />}

      {recentUsers.length > 0 && (
        <RecentSearches
          users={recentUsers}
          onSelect={(username) => {
            setUsername(username);
            setSubmittedUsername(username);
          }}
        />
      )}
    </>
  );
};

export default UserSearch;
