import { useState, useEffect } from "react";
import UserCard from "../components/UserCard";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        const data = await response.json();
        console.log(data);
        setUsers(data);
        setLoading(false);
      } catch {
        setError("Something went wrong");
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);
  if (loading) {
    return <h1>Loading...</h1>;
  }
  if (error) {
    return <h1>{error}</h1>;
  }

  return (
    <div
      className="grid
grid-cols-1
md:grid-cols-2
lg:grid-cols-3
gap-2
p-6"
    >
      {users.map((user) => (
        <UserCard
          key={user.id}
          name={user.name}
          email={user.email}
          company={user.company.name}
        />
      ))}
    </div>
  );
}
