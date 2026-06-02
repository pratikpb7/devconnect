import api from "./api";

export default async function deleteUserService(id) {
  const response = await api.delete(
    `/users/${id}`
  );

  return response.data;
}