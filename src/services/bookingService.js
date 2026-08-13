const API_URL = "http://localhost:5000/api/bookings";

// Get one booking
export const getBooking = async (id) => {
  const response = await fetch(
    `${API_URL}/${id}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to fetch booking"
    );
  }

  return data;
};


// Create booking
export const createBooking = async (bookingData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bookingData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to create booking"
    );
  }

  return data.booking || data;
};


// Confirm payment
export const confirmBooking = async (id) => {
  const response = await fetch(
    `${API_URL}/${id}/confirm`,
    {
      method: "PUT",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to confirm booking"
    );
  }

  return data.booking || data;
};