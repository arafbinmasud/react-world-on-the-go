import React, { useState } from "react";
import './Country.css'

const Country = ({ country, handleVisitedCountries, handleVisitedFlags }) => {

    const [isVisited, setIsVisited] = useState(false)
    // console.log(country)

    const handleVisited = () => {
        //Ternary 
        // setIsVisited(isVisited ? false : true)

        //recommended
        setIsVisited(!isVisited)
        handleVisitedCountries(country)
    }
   return (
    <div className={`country ${isVisited && 'country-visited'}`}>
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h3>Name: {country.name.common} </h3>
      <p>Population: {country.population.population}</p>
      <p>Area: {country.area.area} ({country.area.area > 300000 ? "Big Country" : "Small Country"})</p>
      <p>Continent: {country.region.region}</p>
      <p></p>
      <div className="btn-container">
      <button onClick={handleVisited}>
        {isVisited? "Visited" : "Not Visited"}
      </button>
        <button onClick={() => {handleVisitedFlags(country.flags.flags.png)}}>Add Visited</button>
        </div>
    </div>
  );
};

export default Country;
