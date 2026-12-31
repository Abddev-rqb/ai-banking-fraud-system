import { useEffect, useState } from "react";

function App() {
  const [apiStatus, setApiStatus] = useState("Checking API...");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/health/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("API request failed");
        }
        return response.json();
      })
      .then((data) => {
        setApiStatus(`${data.status}: ${data.message}`);
      })
      .catch(() => {
        setApiStatus("Backend connection failed");
      });
  }, []);

  return (
    <main>
      <h1>AI Banking Risk & Fraud Monitoring System</h1>
      <h2>System Health</h2>
      <p>{apiStatus}</p>
    </main>
  );
}

export default App;