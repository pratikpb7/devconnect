import api from "./api";

export default async function addUserService(userData) {
  const response = await api.post(
    "/users",
    userData
  );

  return response.data;
}