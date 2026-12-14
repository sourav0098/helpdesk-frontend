
export const getTickets = async (
  token,
  page = 1,
  limit = 10,
  status = "",
  priority = ""
) => {
  const params = new URLSearchParams({
    page,
    limit,
  });

  if (status) {
    params.append("status", status);
  }

  if (priority) {
    params.append("priority", priority);
  }

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/tickets?${params}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  return { response, data };
};
