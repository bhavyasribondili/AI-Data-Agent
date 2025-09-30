import { useState } from "react";
import { uploadFile } from "../services/api";

export default function FileUpload({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(""); // to show success or error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setMessage("❌ Please select a file first.");
    setLoading(true);
    setMessage(""); // clear previous messages
    const formData = new FormData();
    formData.append("file", file);
    try {
      const data = await uploadFile(formData);
      onUploadSuccess(data); // pass entire response to parent
      setMessage(`✅ Uploaded: ${data.filename} (${data.rows} rows, ${data.columns} cols)`);
    } catch (err) {
      console.error(err);
      setMessage("❌ Upload failed. Check backend or network.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded max-w-md mx-auto mt-10">
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="border p-2 rounded"
      />
      <button
        type="submit"
        disabled={loading}
        className="ml-2 bg-blue-500 text-white px-4 py-1 rounded"
      >
        {loading ? "Uploading..." : "Upload"}
      </button>
      {message && <p className="mt-2 text-center">{message}</p>}
    </form>
  );
}
