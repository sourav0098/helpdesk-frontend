// Fetch dashboard statistics and recent tickets
export const getDashboardStats = async (token) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/dashboard`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const data = await response.json();

  return { response, data };
};