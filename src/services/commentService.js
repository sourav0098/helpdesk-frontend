// Fetch comments for a specific ticket
export const getComments = async (token, ticketId) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/tickets/${ticketId}/comments`,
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

// Add a comment to a specific ticket
export const addComment = async (token, ticketId, message) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/tickets/${ticketId}/comments`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ message }),
    },
  );

  const data = await response.json();

  return { response, data };
};