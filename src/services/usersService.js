import axios from "axios";
import api from "./api";

export default async function usersService() {
  const response = await api.get("/users");

  return response.data;
}
