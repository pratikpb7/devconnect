export default function EditUserModal({
  editingUser,
  setEditingUser,
  handleUpdate,
}) {
  if (!editingUser) return null;
  return (
    <div
      className="
 fixed
 inset-0
 bg-black/50
 flex
 justify-center
 items-center
 p-4
 z-50
 "
    >
      <div
        className="bg-white p-6 rounded-lg w-full max-w-md text-black relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setEditingUser(null)}
          className="absolute top-1 right-2 text-2xl font-bold"
        >
          ×
        </button>
        <h2 className="text-xl font-bold mb-2">Editing User</h2>

        <input
          type="text"
          value={editingUser.name}
          onChange={(e) =>
            setEditingUser({
              ...editingUser,
              name: e.target.value,
            })
          }
          className="border p-2 rounded w-full"
        />

        <input
          type="text"
          value={editingUser.email}
          onChange={(e) =>
            setEditingUser({
              ...editingUser,
              email: e.target.value,
            })
          }
          className="border p-2 rounded w-full"
        />

        <button
          onClick={handleUpdate}
          className="bg-green-500 text-white px-4 py-2 rounded mt-3"
        >
          Update User
        </button>
      </div>
    </div>
  );
}
