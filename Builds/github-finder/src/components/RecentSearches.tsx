import { FaClock, FaUser } from 'react-icons/fa';
import { useQueryClient } from '@tanstack/react-query';
import { fetchGitHubUser } from '../api/github';

interface RecentSearchesProps {
  users: string[];
  onSelect: (username: string) => void;
}

const RecentSearches = ({ users, onSelect }: RecentSearchesProps) => {
  const queryClient = useQueryClient();

  return (
    <div className="recent-searches">
      <div className="recent-header">
        <FaClock />
        <h3>Recent Searches</h3>
      </div>
      <ul className="recent-list">
        {users.map((user) => (
          <li key={user}>
            <button
              className="recent-option"
              onClick={() => onSelect(user)}
              onMouseEnter={() => {
                queryClient.prefetchQuery({
                  queryKey: ['user', user],
                  queryFn: () => fetchGitHubUser(user),
                });
              }}
            >
              <FaUser className="recent-icon" />
              {user}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentSearches;
