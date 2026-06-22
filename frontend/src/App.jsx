import { useEffect, useState } from "react";

function App() {
  const [status, setStatus] = useState("Checking...");

  useEffect(() => {
    fetch("http://localhost:5000/api/healthcheck")
      .then((res) => res.json())
      .then((data) => {
        if (data.db === "connected") {
          setStatus("🟢 System Online");
        }
      })
      .catch(() => {
        setStatus("🔴 Offline");
      });
  }, []);

  return (
    <div>
      <h1>Mechanic Booking System</h1>
      <h2>{status}</h2>
    </div>
  );
}

export default App;