import { useQuery } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { fetchGitHubUser } from '../api/github';
import UserCard from './UserCard';
import RecentSearches from './RecentSearches';
import { useDebounce } from 'use-debounce';
import { searchGitHubUser } from '../api/github';
import type { GitHubUser } from '../types';
import SuggestionDropdown from './SuggestionDropdown';

const UserSearch = () => {
  const [username, setUsername] = useState('');
  const [submittedUsername, setSubmittedUsername] = useState('');
  const [recentUsers, setRecentUsers] = useState<string[]>(() => {
    const stored = localStorage.getItem('recentUsers');
    return stored ? JSON.parse(stored) : [];
  });

  const [debouncedUsername] = useDebounce(username, 400);

  const [suggestions, setSuggestions] = useState<GitHubUser[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Query to fetch suggestions
  useEffect(() => {
    let cancelled = false;
    if (debouncedUsername.length > 1) {
      searchGitHubUser(debouncedUsername)
        .then((users) => {
          if (!cancelled) {
            setSuggestions(users);
            setShowSuggestions(true);
          }
        })
        .catch((error) => {
          if (!cancelled) {
            console.error('Error fetching suggestions:', error);
            setSuggestions([]);
            setShowSuggestions(false);
          }
        });
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
    return () => {
      cancelled = true;
    };
  }, [debouncedUsername]);

  const { data, isLoading, error } = useQuery({
    queryKey: ['user', submittedUsername],
    queryFn: () => fetchGitHubUser(submittedUsername),
    enabled: !!submittedUsername,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) return;
    if (trimmed) {
      setSubmittedUsername(trimmed);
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
            }}
            onFocus={() => {
              if (suggestions.length > 0) {
                setShowSuggestions(true);
              }
            }}
            onBlur={() => {
              // Delay hiding suggestions to allow clicking on them
              setTimeout(() => setShowSuggestions(false), 200);
            }}
          />
          {suggestions && suggestions?.length > 0 && showSuggestions && (
            <SuggestionDropdown
              suggestions={suggestions}
              show={suggestions.length > 0}
              onSelect={(username) => {
                setUsername(username);
                setSubmittedUsername(username);
                setSuggestions([]);
                setShowSuggestions(false);
                setRecentUsers((prev) => {
                  const updated = [
                    username,
                    ...prev.filter((user) => user !== username),
                  ].slice(0, 5);
                  return updated;
                });
              }}
            />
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
