import { useState } from "react";
import axios from "axios";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const sendPrompt = async () => {
    if (!prompt) return;
    setLoading(true);
    
    try {
      const res = await axios.post("http://localhost:3000/nick", { prompt });
      setResponse(res.data.reply);
    } catch (error) {
      setResponse("Error communicating with Nick.");
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
      <h1 className="text-3xl font-bold mb-4">Nick - AI Assistant</h1>
      <textarea
        className="w-96 h-20 p-3 bg-gray-800 rounded-lg border border-gray-600 focus:outline-none"
        placeholder="Ask Nick anything..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <button
        className="mt-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg"
        onClick={sendPrompt}
        disabled={loading}
      >
        {loading ? "Thinking..." : "Ask Nick"}
      </button>
      {response && (
        <div className="mt-4 p-3 w-96 bg-gray-700 rounded-lg">
          <strong>Nick:</strong> {response}
        </div>
      )}
    </div>
  );
}
