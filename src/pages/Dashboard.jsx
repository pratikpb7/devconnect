import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import useDebounce from "../hooks/useDebounce";
import usersService from "../services/usersService";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import deleteUserService from "../services/deleteUserService";
import updateUserService from "../services/updateUserService";
import EditUserModal from "../components/EditUserModal";

export default function Dashboard() {
  // const dashboardData = [
  //   {
  //     id: 1,
  //     title: "Total Users",
  //     value: "1,240",
  //   },
  //   {
  //     id: 2,
  //     title: "Revenue",
  //     value: "$12,400",
  //   },
  //   {
  //     id: 3,
  //     title: "Orders",
  //     value: "320",
  //   },
  // ];
  const { users, setUsers } = useContext(UserContext);

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingUser, setEditingUser] = useState(null);

  const handleDelete = async (id) => {
    try {
      await deleteUserService(id);

      const updatedUsers = users.filter((user) => user.id !== id);

      setUsers(updatedUsers);
    } catch (error) {
      console.log(error);

      alert("Delete failed");
    }
  };
  const handleEdit = (user) => {
    console.log(user);
    setEditingUser(user);
  };

  const handleUpdate = async () => {
    try {
      const response = await updateUserService(editingUser.id, editingUser);

      console.log(response);

      const updatedUsers = users.map((user) =>
        user.id === editingUser.id ? editingUser : user,
      );

      setUsers(updatedUsers);

      setEditingUser(null);
    } catch (error) {
      console.log(error);

      alert("Update failed");   
    }
  };

  // const filtereddata = dashboardData.filter((item) =>
  //   item.title.toLowerCase().includes(debouncedSearch.toLowerCase()),
  // );
  const debouncedSearch = useDebounce(search, 500);
    const filteredUsers = users.filter((user) =>
            user.name.toLowerCase().includes(debouncedSearch.toLowerCase()),
          )

          

 useEffect(() => {
  console.log("useEffect running");

  const getUser = async () => {
    try {
      console.log("Calling API...");
      setLoading(true);

      const data = await usersService();
       console.log("API Response:", data);


      setUsers(data);

      setLoading(false);
    } catch {
      console.log("ERROR:", error);
      setError("Something went wrong");
      setLoading(false);
    }
  };

  getUser();
}, []);

  if (loading || error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-white">
          {loading ? "Loading Dashboard..." : error}
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col items-center  md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        </div>
        <div className="w-full max-w-sm">
          <input
            placeholder="Search by name..."
            className="p-3 text-center rounded-lg w-50 md:w-70 border border-zinc-700 bg-zinc-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <EditUserModal
        editingUser={editingUser}
        setEditingUser={setEditingUser}
        handleUpdate={handleUpdate}
      />

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredUsers.map((data) => (
          <DashboardCard
            key={data.id}
            id={data.id}
            title={data.name}
            value={data.email}
            company={data.company.name}
            onDelete={handleDelete}
            onEdit={handleEdit}
            user={data}
          />
        ))}
      </section>
    </div>
  );
}
