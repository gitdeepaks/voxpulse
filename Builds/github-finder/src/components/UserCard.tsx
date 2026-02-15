import { FaGithub, FaUserMinus, FaUserPlus } from 'react-icons/fa';
import type { GitHubUser } from '../types';
import { checkIfFollowingUser, followUser, unfollowUser } from '../api/github';
import { useQuery, useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

const UserCard = ({ user }: { user: GitHubUser }) => {
  const { data: isFollowing, refetch } = useQuery({
    queryKey: ['follow-status', user.login],
    queryFn: () => checkIfFollowingUser(user.login),
    enabled: !!user.login,
  });

  //Mutation to  follow user
  const followMutation = useMutation({
    mutationFn: () => followUser(user.login),
    onSuccess: () => {
      toast.success(`you have followed ${user.login}`);
      refetch();
    },
    onError: (error: Error) => {
      toast.error(`Error following user: ${error.message}`);
    },
  });

  //Mutation to unfollow user
  const unfollowMutation = useMutation({
    mutationFn: () => unfollowUser(user.login),
    onSuccess: () => {
      toast.success(`you have unfollowed ${user.login}`);
      refetch();
    },
    onError: (error: Error) => {
      toast.error(`Error unfollowing user: ${error.message}`);
    },
  });

  const handleFollowToggle = () => {
    if (isFollowing) {
      unfollowMutation.mutate();
    } else {
      followMutation.mutate();
    }
  };

  return (
    <div className="user-card">
      <img src={user.avatar_url} alt={user.name} className="avatar" />
      <h2>{user.name || user.login}</h2>
      <p className="bio">{user.bio || 'No bio'}</p>

      <div className="user-card-buttons">
        <button
          disabled={followMutation.isPending || unfollowMutation.isPending}
          onClick={handleFollowToggle}
          className={`follow-btn ${isFollowing ? 'following' : ''}`}
        >
          {isFollowing ? (
            <>
              <FaUserMinus className="follow-icon" /> Following
            </>
          ) : (
            <>
              <FaUserPlus className="follow-icon" /> Follow User
            </>
          )}
        </button>
        <a
          href={user.html_url}
          className="profile-btn"
          target="_blank"
          rel="noopener noreferral"
        >
          <FaGithub />
          View Profile
        </a>
      </div>
    </div>
  );
};

export default UserCard;
