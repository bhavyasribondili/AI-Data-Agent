import React, { useState } from "react";
import axios from "axios";
import { Bar, Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function App() {
  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [chartData, setChartData] = useState(null);

  const handleUpload = async () => {
    if (!file) return alert("Select a file first.");
    const formData = new FormData();
    formData.append("file", file);
    const res = await axios.post("http://127.0.0.1:8000/upload", formData);
    alert(res.data.message);
  };

  const handleAsk = async () => {
    if (!question) return alert("Type a question.");
    const res = await axios.post("http://127.0.0.1:8000/ask", { question });
    setAnswer(res.data.answer);
    setChartData(res.data.chart || null);
  };

  const renderChart = () => {
    if (!chartData) return null;
    const data = { labels: chartData.labels, datasets: [{ label: answer, data: chartData.values, backgroundColor: chartData.labels.map(() => "rgba(75,192,192,0.6)"), borderColor: chartData.labels.map(() => "rgba(75,192,192,1)"), borderWidth: 1 }] };
    return chartData.type === "pie" ? <Pie data={data} /> : <Bar data={data} />;
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>AI Data Agent</h1>
      <div>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button onClick={handleUpload}>Upload Excel</button>
      </div>
      <div style={{ marginTop: "1rem" }}>
        <input type="text" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask a question..." style={{ width: "300px" }} />
        <button onClick={handleAsk}>Ask</button>
      </div>
      <div style={{ marginTop: "1rem" }}>
        <strong>Answer:</strong> {answer}
      </div>
      <div style={{ marginTop: "2rem", width: "500px", height: "400px" }}>
        {renderChart()}
      </div>
    </div>
  );
}

export default App;
