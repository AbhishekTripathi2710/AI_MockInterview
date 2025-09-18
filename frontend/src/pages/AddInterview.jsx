import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function AddInterview() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/interviews", { question, answer });
      navigate("/");
    } catch {
      alert("Failed to save interview");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleSubmit} className="p-6 bg-white rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4">Add Interview</h2>
        <input type="text" placeholder="Question" className="border p-2 mb-2 w-full"
          onChange={(e) => setQuestion(e.target.value)} />
        <textarea placeholder="Answer" className="border p-2 mb-2 w-full"
          onChange={(e) => setAnswer(e.target.value)} />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Save
        </button>
      </form>
    </div>
  );
}
