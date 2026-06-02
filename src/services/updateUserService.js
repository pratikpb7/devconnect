import api from "./api";

export default async function updateUserService(
  id,
  updatedData
) {
  const response = await api.put(
    `/users/${id}`,
    updatedData
  );

  return response.data;
}