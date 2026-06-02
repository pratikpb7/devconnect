// import Dashboard from "../pages/Dashboard"

export default function DashboardCard({
  title,
  id,
  value,
  company,
  onDelete,
  onEdit,
  user,
}) {
  return (
    <div className="bg-zinc-800 p-5 rounded-lg border border-zinc-700 shadow-md hover:shadow-xl hover:scale-[1.02] transition duration-300 flex flex-col h-full text-white">
      <div className="flex-grow">
        <h1 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-1">
          {title}
        </h1>
        <h6 className="text-xl md:text-2xl font-bold break-words mb-2">
          {value}
        </h6>
        <p className="text-zinc-400 text-sm mb-4">{company}</p>
      </div>
      <div className="flex gap-2 mt-4">
        <button
          onClick={() => onEdit(user)}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm font-medium transition"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(id)}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded text-sm font-medium transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
