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