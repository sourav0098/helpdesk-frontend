// Fetch tickets with pagination and optional filters
export const getTickets = async (
  token,
  page = 1,
  limit = 10,
  status = "",
  priority = "",
) => {
  // Build query parameters for pagination
  const params = new URLSearchParams({
    page,
    limit,
  });

  // Add filters only when a value is provided
  if (status) {
    params.append("status", status);
  }

  if (priority) {
    params.append("priority", priority);
  }

  // Send GET request to fetch tickets
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/tickets?${params}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  // Convert JSON response into a JavaScript object
  const data = await response.json();

  return { response, data };
};

// Fetch a single ticket using its ID
export const getTicketById = async (token, id) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/tickets/${id}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  // Read the ticket details returned by the backend
  const data = await response.json();

  return { response, data };
};

// Create a new ticket
export const createTicket = async (token, ticketData) => {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/tickets`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(ticketData),
  });

  const data = await response.json();

  return { response, data };
};

// Update an existing ticket
export const updateTicket = async (token, id, updatedTicket) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/tickets/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      // Convert the updated ticket object into JSON
      body: JSON.stringify(updatedTicket),
    },
  );

  // Read the backend response
  const data = await response.json();

  return { response, data };
};

// Delete an existing ticket (Admin only)
export const deleteTicket = async (token, id) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/tickets/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const data = await response.json();
  return { response, data };
};

// Get all agents
export const getAgents = async (token) => {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/agents`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();
  return { response, data };
};

// Assign a ticket to an agent (Admin only)
export const assignTicket = async (token, id, agentId) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/tickets/${id}/assign`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ agentId }),
    },
  );

  const data = await response.json();
  return { response, data };
};
