import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
 

  useEffect(() => {
    fetch("https://xcountries-backend.labs.crio.do/all")
      .then((response) => {
        return response.json();
      })
      .then((data) => setCountries(data))
      .catch((err) => console.error("Error fetching data:"));
  }, []);

  return (
    
      <div className="grid">
        {countries.map((country) => (
          <div>
            <img
              src={country.flag}
              alt={`Flag of ${country.name}`}
            />
            <p>{country.name}</p>
          </div>
        ))}
      </div>
   
  );
}

export default App;
