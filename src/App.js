import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://xcountries-backend.labs.crio.do/all")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch countries");
        }
        return response.json();
      })
      .then((data) => setCountries(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="container">
      <h2>Country Flags</h2>

      {error && <p className="error">{error}</p>}

      <div className="grid">
        {countries.map((country) => (
          <div className="card" key={country.code}>
            <img
              src={country.flag}
              alt={`Flag of ${country.name}`}
            />
            <p>{country.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
