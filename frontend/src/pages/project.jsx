import { useState, useEffect } from "react";
import API from "../components/api";

function Project() {
    const [projects, setProjects] = useState([]);
    const [teams, setTeams] = useState([]);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);

    const [project, setProject] = useState({
        projectId: "",
        projectName: "",
        projectLeader: "",
        teamId: ""
    });

    const [editId, setEditId] = useState(null);

    const getProjects = async () => {
        try {
            const response = await API.get("/api/projects/all");
            setProjects(response.data);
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

    useEffect(() => {
        getProjects();
        getTeams();
    }, []);

    const handleChange = (e) => {
        setProject({ ...project, [e.target.name]: e.target.value });
    };

    const clearForm = () => {
        setProject({
            projectId: "",
            projectName: "",
            projectLeader: "",
            teamId: ""
        });
        setEditId(null);
        setShowForm(false);
    };

    const openCreateForm = () => {
        clearForm();
        setShowForm(true);
    };

    const createProject = async (e) => {
        e.preventDefault();

        try {
            await API.post("/api/projects/create", project);
            alert("Project created successfully");
            clearForm();
            getProjects();
        } catch (error) {
            alert(error.response?.data?.message || "Error creating project");
        }
    };

    const handleEdit = (item) => {
        setProject({
            projectId: item.projectId,
            projectName: item.projectName,
            projectLeader: item.projectLeader,
            teamId: item.teamId
        });

        setEditId(item.projectId);
        setShowForm(true);
    };

    const updateProject = async (e) => {
        e.preventDefault();

        try {
            await API.put(`/api/projects/update/${editId}`, project);
            alert("Project updated successfully");
            clearForm();
            getProjects();
        } catch (error) {
            alert(error.response?.data?.message || "Error updating project");
        }
    };

    const deleteProject = async (projectId) => {
        if (!window.confirm("Are you sure you want to delete this project?")) return;

        try {
            await API.delete(`/api/projects/delete/${projectId}`);
            alert("Project deleted successfully");
            getProjects();
        } catch (error) {
            alert(error.response?.data?.message || "Error deleting project");
        }
    };

    const filteredProjects = projects.filter((item) => {
        const assignedTeam = teams.find(team => team.teamId === item.teamId);
        const searchText = search.toLowerCase();

        return (
            item.projectId?.toLowerCase().includes(searchText) ||
            item.projectName?.toLowerCase().includes(searchText) ||
            item.projectLeader?.toLowerCase().includes(searchText) ||
            item.teamId?.toLowerCase().includes(searchText) ||
            assignedTeam?.teamName?.toLowerCase().includes(searchText)
        );
    });

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-5">
                <h2 className="text-2xl font-bold">Project Management</h2>

                <button
                    onClick={showForm ? clearForm : openCreateForm}
                    className="bg-teal-700 text-white px-5 py-2 rounded-lg"
                >
                    {showForm ? "Close Form" : "+ Create Project"}
                </button>
            </div>

            {showForm && (
                <form onSubmit={editId ? updateProject : createProject} className="bg-white shadow p-5 rounded-lg mb-6">
                    <h3 className="text-lg font-semibold mb-4">
                        {editId ? "Update Project" : "Create New Project"}
                    </h3>

                    <input type="text" name="projectId" placeholder="Project ID" value={project.projectId} onChange={handleChange} disabled={!!editId} required className="border p-2 rounded w-full mb-3" />

                    <input type="text" name="projectName" placeholder="Project Name" value={project.projectName} onChange={handleChange} required className="border p-2 rounded w-full mb-3" />

                    <input type="text" name="projectLeader" placeholder="Project Leader" value={project.projectLeader} onChange={handleChange} required className="border p-2 rounded w-full mb-3" />

                    <select name="teamId" value={project.teamId} onChange={handleChange} required className="border p-2 rounded w-full mb-3">
                        <option value="">Select Team</option>
                        {teams.map((team) => (
                            <option key={team.teamId} value={team.teamId}>
                                {team.teamName} ({team.teamId})
                            </option>
                        ))}
                    </select>

                    <button type="submit" className="bg-teal-700 text-white px-5 py-2 rounded mr-2">
                        {editId ? "Update Project" : "Create Project"}
                    </button>

                    <button type="button" onClick={clearForm} className="bg-gray-500 text-white px-5 py-2 rounded">
                        Cancel
                    </button>
                </form>
            )}

            <h3 className="text-xl font-semibold mb-4">All Projects</h3>

            <input
                type="text"
                placeholder="Search by project ID, name, leader or team..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border p-3 rounded-lg w-full mb-4 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />

            <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-white shadow rounded-lg">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="border p-3">Project ID</th>
                            <th className="border p-3">Project Name</th>
                            <th className="border p-3">Project Leader</th>
                            <th className="border p-3">Assigned Team</th>
                            <th className="border p-3">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredProjects.map((item) => {
                            const assignedTeam = teams.find(team => team.teamId === item.teamId);

                            return (
                                <tr key={item.projectId}>
                                    <td className="border p-3">{item.projectId}</td>
                                    <td className="border p-3">{item.projectName}</td>
                                    <td className="border p-3">{item.projectLeader}</td>
                                    <td className="border p-3">
                                        {assignedTeam ? assignedTeam.teamName : item.teamId}
                                    </td>
                                    <td className="border p-3">
                                        <button onClick={() => handleEdit(item)} className="bg-blue-600 text-white px-3 py-1 rounded mr-2">
                                            Edit
                                        </button>

                                        <button onClick={() => deleteProject(item.projectId)} className="bg-red-600 text-white px-3 py-1 rounded">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}

                        {filteredProjects.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center p-4">
                                    No matching projects found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Project;