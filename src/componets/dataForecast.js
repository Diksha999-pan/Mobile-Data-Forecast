import { useState } from "react";

export default function DataForecast() {
  const [used, setUsed] = useState("");
  const [daysPassed, setDaysPassed] = useState("");
  const [totalDays, setTotalDays] = useState("");
  const [forecast, setForecast] = useState(null);

  const calculateForecast = () => {
    const daily = used / daysPassed;
    const result = daily * totalDays;
    setForecast(result.toFixed(2));
  };

  return (
    <div>
      <h2>Mobile Data Forecast</h2>

      <input
        type="number"
        placeholder="Total Data Used (GB)"
        value={used}
        onChange={(e) => setUsed(e.target.value)}
      />

      <input
        type="number"
        placeholder="Days Passed"
        value={daysPassed}
        onChange={(e) => setDaysPassed(e.target.value)}
      />

      <input
        type="number"
        placeholder="Total Days"
        value={totalDays}
        onChange={(e) => setTotalDays(e.target.value)}
      />

      <button onClick={calculateForecast}>
        Calculate
      </button>

      {forecast && (
        <div>
          <h3>Predicted Usage: {forecast} GB</h3>
        </div>
      )}
    </div>
  );
}