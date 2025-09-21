import './Country.css';
import { useState } from 'react';

export default function Country({ country ,handleVisitedCountries, handleVisitedFlags}) {
    
    const { name, flags, languages } = country;
    
    // show whether the button is visited or not
    const [visited, setVisited] = useState(false);

    const handleVisited = () => {
        // way - 1
        // setVisited(visited ? true : false)
        //or use it as way - 2
        if (visited) {
            setVisited(false);
        }
        else {
            setVisited(true);
        }

        // way - 3
        //setVisited(!visited)
        handleVisitedCountries(country);
        handleVisitedFlags(flags);

    }
    return (

        // <div className={`country  ${visited ? 'country-visited' : 'country-not-visited'}`}>

        
        <div className={`country  ${visited && 'country-visited'}`}>

            <h3>Country Name: {name.common} </h3>
            <img src={flags.flags?.png} alt={flags.flags.svg} />
            <h3>Language: {languages?.languages?.ara} </h3>
            <h3>Area: {country.area.area} ||| {country.area.area > 300000 ? "Big Country" : "Small Country"} </h3>
            <button onClick={handleVisited}>
                {visited ? 'Visited' : 'Not Visited'}
            </button>
            <button onClick={() => { handleVisitedFlags(flags.flags?.png) }}>Add visited flags : </button>
        </div>
    )
}