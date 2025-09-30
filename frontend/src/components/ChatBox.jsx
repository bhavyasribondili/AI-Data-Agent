import { useState } from "react";

export default function ChatBox({ onSendQuestion }) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    await onSendQuestion(question); // send question to parent
    setQuestion("");
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-2">
      <input
        type="text"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask a question about your Excel file..."
        className="border rounded p-2 w-full"
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-green-500 text-white px-4 py-1 rounded self-start"
      >
        {loading ? "Thinking..." : "Ask"}
      </button>
    </form>
  );
}
