import { useState } from "react";

export default function Dashboard() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Learn Node.js",
      description: "Backend API",
      status: "In Progress",
      priority: "High",
    },
    {
      id: 2,
      title: "React Practice",
      description: "Build UI daily",
      status: "Pending",
      priority: "Medium",
    },
  ]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  // ADD OR UPDATE TASK
  const addTask = () => {
    if (!title.trim()) return;

    if (editId !== null) {
      setTasks(
        tasks.map((task) =>
          task.id === editId
            ? { ...task, title, description }
            : task
        )
      );

      setEditId(null);
    } else {
      const newTask = {
        id: Date.now(),
        title,
        description,
        status: "Pending",
        priority: "Low",
      };

      setTasks([...tasks, newTask]);
    }

    setTitle("");
    setDescription("");
  };

  // EDIT
  const handleEdit = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditId(task.id);
  };

  // DELETE
  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));

    if (editId === id) {
      setEditId(null);
      setTitle("");
      setDescription("");
    }
  };

  // COMPLETE / PENDING
  const toggleStatus = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status:
                task.status === "Completed"
                  ? "Pending"
                  : "Completed",
            }
          : task
      )
    );
  };

  // SEARCH
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.length - completed;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-100 p-6">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl text-white p-8 shadow-xl mb-8 flex justify-between items-center">

          <div>
            <h1 className="text-4xl font-bold">
              👋 Welcome Back!
            </h1>

            <p className="mt-2 text-blue-100">
              Manage your tasks and boost productivity.
            </p>

            <p className="mt-2 text-sm text-blue-200">
              {new Date().toDateString()}
            </p>
          </div>

          <button
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/";
            }}
            className="bg-white text-purple-600 px-5 py-2 rounded-xl font-semibold"
          >
            Logout
          </button>

        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-5 mb-8">

          <div className="bg-white rounded-2xl p-5 shadow-lg">
            <p className="text-gray-500">📋 Total Tasks</p>
            <h2 className="text-3xl font-bold mt-2">
              {tasks.length}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-lg">
            <p className="text-gray-500">✅ Completed</p>
            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {completed}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-lg">
            <p className="text-gray-500">⏳ Pending</p>
            <h2 className="text-3xl font-bold text-orange-500 mt-2">
              {pending}
            </h2>
          </div>

        </div>

        {/* TASK FORM */}
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-8">

          <h2 className="text-2xl font-bold mb-5">
            {editId ? "✏️ Update Task" : "➕ Add New Task"}
          </h2>

          <input
            className="w-full border border-gray-300 rounded-xl p-3 mb-3"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="w-full border border-gray-300 rounded-xl p-3 mb-4"
            rows="3"
            placeholder="Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button
            onClick={addTask}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            {editId ? "Update Task" : "+ Add Task"}
          </button>

        </div>

        {/* SEARCH */}
        <input
          className="w-full bg-white rounded-xl shadow p-3 mb-6 border"
          placeholder="🔍 Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* EMPTY STATE */}
        {filteredTasks.length === 0 && (
          <div className="bg-white p-10 rounded-3xl text-center shadow">
            <h2 className="text-2xl font-bold">
              🎉 No Tasks Found
            </h2>

            <p className="text-gray-500 mt-2">
              Add a new task to get started.
            </p>
          </div>
        )}

        {/* TASKS */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="bg-white rounded-3xl p-6 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-300"
            >
              <h2 className="text-xl font-bold mb-2">
                {task.title}
              </h2>

              <p className="text-gray-500 mb-5">
                {task.description}
              </p>

              <div className="flex justify-between items-center mb-4">

                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    task.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {task.status}
                </span>

                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    task.priority === "High"
                      ? "bg-red-100 text-red-600"
                      : task.priority === "Medium"
                      ? "bg-orange-100 text-orange-600"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  {task.priority}
                </span>

              </div>

              <button
                onClick={() => toggleStatus(task.id)}
                className={`w-full text-white py-2 rounded-lg mb-3 ${
                  task.status === "Completed"
                    ? "bg-orange-500"
                    : "bg-green-500"
                }`}
              >
                {task.status === "Completed"
                  ? "Mark Pending"
                  : "Mark Complete"}
              </button>

              <div className="flex gap-3">

                <button
                  onClick={() => handleEdit(task)}
                  className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(task.id)}
                  className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
                >
                  Delete
                </button>

              </div>
            </div>
          ))}

        </div>

        <div className="text-center mt-12 text-gray-500">
          Built with React • Node.js • MongoDB 🚀
        </div>

      </div>
    </div>
  );
}