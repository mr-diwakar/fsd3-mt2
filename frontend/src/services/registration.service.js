const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');
const REGISTRATIONS_URL = `${API_BASE_URL}/api/registrations`;

const parseResponse = async (response) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
};

export const getRegistrations = async () => {
  const response = await fetch(REGISTRATIONS_URL);
  const result = await parseResponse(response);
  return result.data || [];
};

export const createRegistration = async (registrationData) => {
  const response = await fetch(REGISTRATIONS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(registrationData)
  });

  const result = await parseResponse(response);
  return result;
};
