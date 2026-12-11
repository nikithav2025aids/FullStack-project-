import { useState, useEffect } from "react";
import API from "../components/api";

function Team() {
    const [teams, setTeams] = useState([]);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);

    const [team, setTeam] = useState({
        teamId: "",
        teamName: "",
        teamLeader: "",
        members: ""
    });

    const [editId, setEditId] = useState(null);

    const getTeams = async () => {
        try {
            const response = await API.get("/api/team/all");
            setTeams(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getTeams();
    }, []);

    const handleChange = (e) => {
        setTeam({ ...team, [e.target.name]: e.target.value });
    };

    const resetForm = () => {
        setTeam({ teamId: "", teamName: "", teamLeader: "", members: "" });
        setEditId(null);
        setShowForm(false);
    };

    const openCreateForm = () => {
        resetForm();
        setShowForm(true);
    };

    const createTeam = async (e) => {
        e.preventDefault();

        try {
            const data = {
                ...team,
                members: team.members.split(",").map(member => member.trim()).filter(Boolean)
            };

            await API.post("/api/team/create", data);
            alert("Team created successfully");
            resetForm();
            getTeams();
        } catch (error) {
            console.log("Team Error:", error);
            console.log("Server Response:", error.response?.data);
            alert(error.response?.data?.message || error.message);
        }
    };

    const handleEdit = (item) => {
        setTeam({
            teamId: item.teamId,
            teamName: item.teamName,
            teamLeader: item.teamLeader,
            members: item.members.join(", ")
        });

        setEditId(item.teamId);
        setShowForm(true);
    };

    const updateTeam = async (e) => {
        e.preventDefault();

        try {
            const data = {
                ...team,
                members: team.members.split(",").map(member => member.trim()).filter(Boolean)
            };

            await API.put(`/api/team/update/${editId}`, data);
            alert("Team updated successfully");
            resetForm();
            getTeams();
        } catch (error) {
            alert(error.response?.data?.message || "Error updating team");
        }
    };

    const deleteTeam = async (teamId) => {
        if (!window.confirm("Are you sure you want to delete this team?")) return;

        try {
            await API.delete(`/api/team/delete/${teamId}`);
            alert("Team deleted successfully");
            getTeams();
        } catch (error) {
            alert(error.response?.data?.message || "Error deleting team");
        }
    };

    const filteredTeams = teams.filter((item) => {
        const searchText = search.toLowerCase();

        return (
            item.teamId?.toLowerCase().includes(searchText) ||
            item.teamName?.toLowerCase().includes(searchText) ||
            item.teamLeader?.toLowerCase().includes(searchText) ||
            item.members?.some(member => member.toLowerCase().includes(searchText))
        );
    });

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Team Management</h1>

                <button
                    onClick={showForm ? resetForm : openCreateForm}
                    className="bg-teal-700 text-white px-5 py-2 rounded-lg"
                >
                    {showForm ? "Close Form" : "+ Create Team"}
                </button>
            </div>

            {showForm && (
                <form onSubmit={editId ? updateTeam : createTeam} className="bg-white p-6 rounded-lg shadow mb-8">
                    <h3 className="text-lg font-semibold mb-4">
                        {editId ? "Update Team" : "Create New Team"}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input className="border p-2 rounded" name="teamId" placeholder="Team ID" value={team.teamId} onChange={handleChange} required disabled={!!editId} />

                        <input className="border p-2 rounded" name="teamName" placeholder="Team Name" value={team.teamName} onChange={handleChange} required />

                        <input className="border p-2 rounded" name="teamLeader" placeholder="Team Leader" value={team.teamLeader} onChange={handleChange} required />

                        <input className="border p-2 rounded" name="members" placeholder="Members (comma separated)" value={team.members} onChange={handleChange} />
                    </div>

                    <div className="flex gap-3 mt-5">
                        <button className="bg-teal-700 text-white px-5 py-2 rounded" type="submit">
                            {editId ? "Update Team" : "Create Team"}
                        </button>

                        <button className="bg-gray-500 text-white px-5 py-2 rounded" type="button" onClick={resetForm}>
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            <input
                type="text"
                placeholder="Search by team ID, name, leader or member..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border p-3 rounded-lg w-full mb-5 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />

            <div className="bg-white rounded-lg shadow overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3">Team ID</th>
                            <th className="p-3">Team Name</th>
                            <th className="p-3">Team Leader</th>
                            <th className="p-3">Members</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredTeams.map((item) => (
                            <tr key={item.teamId} className="border-t">
                                <td className="p-3">{item.teamId}</td>
                                <td className="p-3">{item.teamName}</td>
                                <td className="p-3">{item.teamLeader}</td>
                                <td className="p-3">{item.members.join(", ")}</td>
                                <td className="p-3">
                                    <button onClick={() => handleEdit(item)} className="text-blue-600 mr-3">
                                        Edit
                                    </button>

                                    <button onClick={() => deleteTeam(item.teamId)} className="text-red-600">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {filteredTeams.length === 0 && (
                            <tr>
                                <td colSpan="5" className="p-4 text-center text-gray-500">
                                    No matching teams found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Team;