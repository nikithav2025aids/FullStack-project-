import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Projects from "./project";
import Teams from "./team";
import Tasks from "./tasks";

function Dashboard() {
    const [activePage, setActivePage] = useState("Projects");
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        sessionStorage.clear();
        navigate("/login");
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-white shadow-md px-8 py-5">
                <h1 className="text-2xl font-bold text-black-800">
                    Project Management System
                </h1>
            </header>

            <nav className="bg-green-400 text-black px-8 flex items-center justify-between">
                <div className="flex gap-2">
                    {["Projects", "Teams", "Tasks"].map((page) => (
                        <button
                            key={page}
                            onClick={() => setActivePage(page)}
                            className={`px-6 py-4 font-medium transition ${
                                activePage === page
                                    ? "bg-green-200 border-b-4 border-white"
                                    : "hover:bg-green-400"
                            }`}
                        >
                            {page}
                        </button>
                    ))}
                </div>

                <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-md"
                >
                    Logout
                </button>
            </nav>

            <main className="p-4 md:p-6">
                {activePage === "Projects" && <Projects />}
                {activePage === "Teams" && <Teams />}
                {activePage === "Tasks" && <Tasks />}
            </main>
        </div>
    );
}

export default Dashboard;