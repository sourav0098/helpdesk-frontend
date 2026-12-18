// Update an agent's active status
export const updateUserStatus = async (token, userId, isActive) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/auth/users/${userId}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ isActive }),
    },
  );

  const data = await response.json();

  return { response, data };
};


// Create a new agent account
export const createAgent = async (token, agentData) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/auth/agents`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(agentData),
    },
  );

  const data = await response.json();

  return { response, data };
};


// Update a user's profile
export const updateUser = async (token, userId, userData) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/auth/users/${userId}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(userData),
    },
  );

  const data = await response.json();

  return { response, data };
};
