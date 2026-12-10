import { useState, useEffect } from "react";
import API from "../components/api";

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [task, setTask] = useState({
        taskId: "",
        userId: "",
        title: "",
        description: "",
        status: "Pending"
    });
    const [editId, setEditId] = useState(null);

    // GET ALL TASKS
    const getTasks = async () => {
        try {
            const response = await API.get("/api/tasks/all");
            setTasks(response.data);
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    useEffect(() => {
        getTasks();
    }, []);

    // HANDLE INPUT
    const handleChange = (e) => {
        setTask({ ...task, [e.target.name]: e.target.value });
    };

    // CREATE TASK
    const createTask = async (e) => {
        e.preventDefault();
        try {
            await API.post("/api/tasks/create", task);
            alert("Task created successfully");
            setTask({ taskId: "", userId: "", title: "", description: "", status: "Pending" });
            getTasks();
        } catch (error) {
            alert(error.response?.data?.message || "Error creating task");
        }
    };

    // EDIT TASK
    const handleEdit = (item) => {
        setTask({
            taskId: item.taskId,
            userId: item.userId,
            title: item.title,
            description: item.description,
            status: item.status
        });
        setEditId(item.taskId);
    };

    // UPDATE TASK
    const updateTask = async (e) => {
        e.preventDefault();
        try {
            await API.put(`/api/tasks/update/${editId}`, task);
            alert("Task updated successfully");
            setTask({ taskId: "", userId: "", title: "", description: "", status: "Pending" });
            setEditId(null);
            getTasks();
        } catch (error) {
            alert(error.response?.data?.message || "Error updating task");
        }
    };

    // DELETE TASK
    const deleteTask = async (taskId) => {
        try {
            await API.delete(`/api/tasks/delete/${taskId}`);
            alert("Task deleted successfully");
            getTasks();
        } catch (error) {
            alert(error.response?.data?.message || "Error deleting task");
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-5">Task Management</h2>

            <form onSubmit={editId ? updateTask : createTask} className="bg-white shadow p-5 rounded-lg mb-6">
                <input type="text" name="taskId" placeholder="Task ID" value={task.taskId} onChange={handleChange} disabled={!!editId} required className="border p-2 rounded w-full mb-3" />
                <input type="text" name="userId" placeholder="User ID" value={task.userId} onChange={handleChange} required className="border p-2 rounded w-full mb-3" />
                <input type="text" name="title" placeholder="Task Title" value={task.title} onChange={handleChange} required className="border p-2 rounded w-full mb-3" />
                <input type="text" name="description" placeholder="Description" value={task.description} onChange={handleChange} className="border p-2 rounded w-full mb-3" />

                <select name="status" value={task.status} onChange={handleChange} className="border p-2 rounded w-full mb-3">
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                </select>

                <button type="submit" className="bg-green-700 text-white px-5 py-2 rounded mr-2">
                    {editId ? "Update Task" : "Create Task"}
                </button>

                {editId && (
                    <button type="button" onClick={() => {
                        setEditId(null);
                        setTask({ taskId: "", userId: "", title: "", description: "", status: "Pending" });
                    }} className="bg-gray-500 text-white px-5 py-2 rounded">
                        Cancel
                    </button>
                )}
            </form>

            <h3 className="text-xl font-semibold mb-4">All Tasks</h3>

            <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-white shadow rounded-lg">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="border p-3">Task ID</th>
                            <th className="border p-3">User ID</th>
                            <th className="border p-3">Title</th>
                            <th className="border p-3">Description</th>
                            <th className="border p-3">Status</th>
                            <th className="border p-3">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {tasks.map((item) => (
                            <tr key={item.taskId}>
                                <td className="border p-3">{item.taskId}</td>
                                <td className="border p-3">{item.userId}</td>
                                <td className="border p-3">{item.title}</td>
                                <td className="border p-3">{item.description}</td>
                                <td className="border p-3">{item.status}</td>
                                <td className="border p-3">
                                    <button onClick={() => handleEdit(item)} className="bg-blue-600 text-white px-3 py-1 rounded mr-2">Edit</button>
                                    <button onClick={() => deleteTask(item.taskId)} className="bg-red-600 text-white px-3 py-1 rounded">Delete</button>
                                </td>
                            </tr>
                        ))}
                        {tasks.length === 0 && (
                            <tr>
                                <td colSpan="6" className="text-center p-4">No tasks found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Tasks;