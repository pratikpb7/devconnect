import React, { createContext, useState, useEffect } from "react";
import usersService from "../services/usersService";
import useDebounce from "../hooks/useDebounce";

export const UserContext = createContext();

export default function UserProvider({ children }){
  const [allUsers, setAllUsers] = useState([]);
  const [users, setUsers] = useState([]); // This will be the filtered list
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const debouncedSearch = useDebounce(search, 500); // Debounce the search term

  useEffect(() => {
    const fetchAllUsers = async () => {
      try {
        setLoading(true);
        const data = await usersService();
        setAllUsers(data);
        setUsers(data); // Initially, filtered users are all users
      } catch (err) {
        setError("Failed to fetch users.");
      } finally {
        setLoading(false);
      }
    };
    fetchAllUsers();
  }, []); // Fetch all users only once on mount

  useEffect(() => {
    if (debouncedSearch.trim()) {
      const filtered = allUsers.filter((user) =>
        user.name.toLowerCase().includes(debouncedSearch.toLowerCase()),
      );
      setUsers(filtered);
    } else {
      setUsers(allUsers); // If debouncedSearch is empty, show all users
    }
  }, [debouncedSearch, allUsers]); // Re-filter when debouncedSearch or allUsers changes

  return (
    <UserContext.Provider
      value={{ users, setUsers, search, setSearch, loading, error }}
    >
      {children}
    </UserContext.Provider>
  );
};
