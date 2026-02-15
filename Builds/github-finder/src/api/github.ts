export const fetchGitHubUser = async (username: string) => {
  const res = await fetch(
    `${import.meta.env.VITE_GITHUB_API_URL}/users/${username}`
  );
  if (!res.ok) {
    if (res.status === 404) {
      throw new Error('User not found');
    } else if (res.status === 403) {
      throw new Error('API rate limit exceeded. Please try again later.');
    } else {
      throw new Error(`Failed to fetch user: ${res.statusText}`);
    }
  }
  const data = await res.json();
  return data;
};
export const searchGitHubUser = async (query: string) => {
  const res = await fetch(
    `${import.meta.env.VITE_GITHUB_API_URL}/search/users?q=${query}`
  );
  if (!res.ok) {
    if (res.status === 403) {
      throw new Error('API rate limit exceeded. Please try again later.');
    } else {
      throw new Error(`Failed to search users: ${res.statusText}`);
    }
  }
  const data = await res.json();
  return data.items || [];
};

//check of following user user in on github
export const checkIfFollowingUser = async (username: string) => {
  const res = await fetch(
    `${import.meta.env.VITE_GITHUB_API_URL}/user/following/${username}`,
    {
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_GITHUB_API_TOKEN}`,
        Accept: 'application/vnd.github+json',
      },
    }
  );
  // GitHub returns 204 if following, 404 if not following
  if (res.status === 204) {
    return true;
  } else if (res.status === 404) {
    return false;
  } else {
    const errorData = await res.json().catch(() => null);
    throw new Error(
      `Failed to check if following user: ${res.statusText}. ${
        errorData?.message || 'Unknown error'
      }`
    );
  }
};

//follow user on github
export const followUser = async (username: string) => {
  const res = await fetch(
    `${import.meta.env.VITE_GITHUB_API_URL}/user/following/${username}`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_GITHUB_API_TOKEN}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
      },
    }
  );
  if (!res.ok) {
    throw new Error(`Failed to follow user: ${res.statusText}`);
  }
  return true;
};

// unfollow user on github
export const unfollowUser = async (username: string) => {
  const res = await fetch(
    `${import.meta.env.VITE_GITHUB_API_URL}/user/following/${username}`,
    {
      method: 'DELETE',
    }
  );
  if (!res.ok) {
    throw new Error(`Failed to unfollow user: ${res.statusText}`);
  }
  return true;
};
