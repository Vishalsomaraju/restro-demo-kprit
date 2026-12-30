import axios from "axios";

export const getAddressFromLocation = async (latitude, longitude) => {
  const response = await axios.get(
    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
  );

  return response.data;
};
