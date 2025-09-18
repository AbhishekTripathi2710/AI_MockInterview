import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Dashboard() {
  const [interviews, setInterviews] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const res = await API.get("/interviews");
        setInterviews(res.data);
      } catch {
        navigate("/login");
      }
    };
    fetchInterviews();
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">Your Interviews</h2>
      <button onClick={logout} className="bg-red-500 text-white px-3 py-1 rounded ml-4">
        Logout
      </button>
      <ul className="mt-4">
        {interviews.map((intv) => (
          <li key={intv.id} className="border p-2 mb-2 rounded">
            <strong>Q:</strong> {intv.question} <br />
            <strong>A:</strong> {intv.answer}
          </li>
        ))}
      </ul>
      <Link to="/add-interview" className="bg-blue-500 text-white px-4 py-2 rounded">
        Add Interview
      </Link>
    </div>
  );
}
