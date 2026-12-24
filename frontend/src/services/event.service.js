const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');
const EVENTS_URL = `${API_BASE_URL}/api/events`;

const parseResponse = async (response) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
};

export const getEvents = async (search = '') => {
  const trimmedSearch = search.trim();
  const url = trimmedSearch
    ? `${EVENTS_URL}?search=${encodeURIComponent(trimmedSearch)}`
    : EVENTS_URL;

  const response = await fetch(url);
  const result = await parseResponse(response);
  return result.data || [];
};

export const createEvent = async (eventData) => {
  const response = await fetch(EVENTS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(eventData)
  });

  const result = await parseResponse(response);
  return result;
};

export const deleteEvent = async (eventId) => {
  const response = await fetch(`${EVENTS_URL}/${eventId}`, {
    method: 'DELETE'
  });

  const result = await parseResponse(response);
  return result;
};
