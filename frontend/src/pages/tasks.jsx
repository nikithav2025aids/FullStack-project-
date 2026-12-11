import { useState, useEffect } from "react";
import API from "../components/api";

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [teams, setTeams] = useState([]);
    const [projects, setProjects] = useState([]);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);

    const emptyTask = {
        taskId: "",
        title: "",
        description: "",
        teamId: "",
        projectId: "",
        assignedMember: "",
        status: "Pending"
    };

    const [task, setTask] = useState(emptyTask);
    const [editId, setEditId] = useState(null);

    const getTasks = async () => {
        try {
            const response = await API.get("/api/tasks/all");
            setTasks(response.data);
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const getTeams = async () => {
        try {
            const response = await API.get("/api/team/all");
            setTeams(response.data);
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const getProjects = async () => {
        try {
            const response = await API.get("/api/projects/all");
            setProjects(response.data);
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    useEffect(() => {
        getTasks();
        getTeams();
        getProjects();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "teamId") {
            setTask({
                ...task,
                teamId: value,
                projectId: "",
                assignedMember: ""
            });
        } else {
            setTask({ ...task, [name]: value });
        }
    };

    const resetForm = () => {
        setTask({ ...emptyTask });
        setEditId(null);
        setShowForm(false);
    };

    const createTask = async (e) => {
        e.preventDefault();

        try {
            await API.post("/api/tasks/create", task);
            alert("Task assigned successfully");
            resetForm();
            getTasks();
        } catch (error) {
            alert(error.response?.data?.message || "Error creating task");
        }
    };

    const handleEdit = (item) => {
        setTask({
            taskId: item.taskId,
            title: item.title,
            description: item.description,
            teamId: item.teamId,
            projectId: item.projectId,
            assignedMember: item.assignedMember,
            status: item.status
        });

        setEditId(item.taskId);
        setShowForm(true);
    };

    const updateTask = async (e) => {
        e.preventDefault();

        try {
            await API.put(`/api/tasks/update/${editId}`, task);
            alert("Task updated successfully");
            resetForm();
            getTasks();
        } catch (error) {
            alert(error.response?.data?.message || "Error updating task");
        }
    };

    const deleteTask = async (taskId) => {
        if (!window.confirm("Are you sure you want to delete this task?")) return;

        try {
            await API.delete(`/api/tasks/delete/${taskId}`);
            alert("Task deleted successfully");
            getTasks();
        } catch (error) {
            alert(error.response?.data?.message || "Error deleting task");
        }
    };

    const selectedTeam = teams.find(
        (team) => team.teamId === task.teamId
    );

    const filteredProjects = projects.filter(
        (project) => project.teamId === task.teamId
    );

    const filteredTasks = tasks.filter((item) => {
        const team = teams.find((t) => t.teamId === item.teamId);
        const project = projects.find((p) => p.projectId === item.projectId);

        const searchText = [
            item.taskId,
            item.title,
            item.description,
            item.assignedMember,
            item.status,
            team?.teamName,
            project?.projectName
        ].join(" ").toLowerCase();

        return searchText.includes(search.toLowerCase());
    });

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Task Management</h2>

                <button
                    onClick={() => {
                        setTask({ ...emptyTask });
                        setEditId(null);
                        setShowForm(!showForm);
                    }}
                    className="bg-green-700 text-white px-5 py-2 rounded"
                >
                    {showForm ? "Close Form" : "Assign Task"}
                </button>
            </div>

            {showForm && (
                <form
                    onSubmit={editId ? updateTask : createTask}
                    className="bg-white shadow p-5 rounded-lg mb-6"
                >
                    <h3 className="text-xl font-semibold mb-4">
                        {editId ? "Update Task" : "Assign New Task"}
                    </h3>

                    <input type="text" name="taskId" placeholder="Task ID" value={task.taskId} onChange={handleChange} disabled={!!editId} required className="border p-2 rounded w-full mb-3" />

                    <input type="text" name="title" placeholder="Task Title" value={task.title} onChange={handleChange} required className="border p-2 rounded w-full mb-3" />

                    <input type="text" name="description" placeholder="Description" value={task.description} onChange={handleChange} className="border p-2 rounded w-full mb-3" />

                    <select name="teamId" value={task.teamId} onChange={handleChange} required className="border p-2 rounded w-full mb-3">
                        <option value="">Select Team</option>
                        {teams.map((team) => (
                            <option key={team.teamId} value={team.teamId}>
                                {team.teamName} ({team.teamId})
                            </option>
                        ))}
                    </select>

                    <select name="projectId" value={task.projectId} onChange={handleChange} required disabled={!task.teamId || filteredProjects.length === 0} className="border p-2 rounded w-full mb-3">
                        <option value="">
                            {!task.teamId ? "Select Team First" :
                                filteredProjects.length === 0 ? "No Projects for This Team" :
                                    "Select Project"}
                        </option>
                        {filteredProjects.map((project) => (
                            <option key={project.projectId} value={project.projectId}>
                                {project.projectName}
                            </option>
                        ))}
                    </select>

                    <select name="assignedMember" value={task.assignedMember} onChange={handleChange} required disabled={!selectedTeam || !selectedTeam.members?.length} className="border p-2 rounded w-full mb-3">
                        <option value="">Select Team Member</option>
                        {selectedTeam?.members?.map((member, index) => (
                            <option key={index} value={member}>
                                {member}
                            </option>
                        ))}
                    </select>

                    <select name="status" value={task.status} onChange={handleChange} className="border p-2 rounded w-full mb-3">
                        <option value="Pending">Pending</option>
                        <option value="Ongoing">Ongoing</option>
                        <option value="Completed">Completed</option>
                    </select>

                    <button type="submit" className="bg-green-700 text-white px-5 py-2 rounded mr-2">
                        {editId ? "Update Task" : "Assign Task"}
                    </button>

                    <button type="button" onClick={resetForm} className="bg-gray-500 text-white px-5 py-2 rounded">
                        Cancel
                    </button>
                </form>
            )}

            <div className="mb-5">
                <input
                    type="text"
                    placeholder="Search tasks by ID, title, project, team or member..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border p-3 rounded-lg w-full shadow-sm"
                />
            </div>

            <h3 className="text-xl font-semibold mb-4">All Tasks</h3>

            <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-white shadow rounded-lg">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="border p-3">Task ID</th>
                            <th className="border p-3">Title</th>
                            <th className="border p-3">Description</th>
                            <th className="border p-3">Project</th>
                            <th className="border p-3">Team</th>
                            <th className="border p-3">Assigned Member</th>
                            <th className="border p-3">Status</th>
                            <th className="border p-3">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredTasks.map((item) => {
                            const team = teams.find(t => t.teamId === item.teamId);
                            const project = projects.find(p => p.projectId === item.projectId);

                            return (
                                <tr key={item.taskId}>
                                    <td className="border p-3">{item.taskId}</td>
                                    <td className="border p-3">{item.title}</td>
                                    <td className="border p-3">{item.description}</td>
                                    <td className="border p-3">{project?.projectName || item.projectId}</td>
                                    <td className="border p-3">{team?.teamName || item.teamId}</td>
                                    <td className="border p-3">{item.assignedMember}</td>
                                    <td className="border p-3">
                                        <span className={`px-3 py-1 rounded text-sm ${
                                            item.status === "Completed"
                                                ? "bg-green-100 text-green-700"
                                                : item.status === "Ongoing"
                                                    ? "bg-blue-100 text-blue-700"
                                                    : "bg-yellow-100 text-yellow-700"
                                        }`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="border p-3">
                                        <button onClick={() => handleEdit(item)} className="bg-blue-600 text-white px-3 py-1 rounded mr-2">
                                            Edit
                                        </button>
                                        <button onClick={() => deleteTask(item.taskId)} className="bg-red-600 text-white px-3 py-1 rounded">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}

                        {filteredTasks.length === 0 && (
                            <tr>
                                <td colSpan="8" className="text-center p-4">
                                    No matching tasks found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Tasks;