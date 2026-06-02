import { useState } from "react";
import addUserService from "../services/addUserService";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const { users, setUsers } = useContext(UserContext);
  const navigate=useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userdata = {
      name,
      email,
      company: {
        name: company,
      },
    };
    try {
      const response = await addUserService(userdata);
      setUsers([...users,response])
      navigate("/dashboard")
        alert("User added");
      console.log(response);
    
      setName("");
      setEmail("");
      setCompany("");
    } catch (error) {
      console.log(error);

      alert("Something went wrong");
      
    }
  };

  return (
    <div className="flex justify-center mt-10">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 w-full max-w-sm"
      >
        <h1 className="text-2xl font-bold">Add User</h1>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="text"
          placeholder="Enter Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="border p-2 rounded"
        />

        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Add User
        </button>
      </form>
    </div>
  );
}
