import { use, useState } from "react";
import Country from "../Country/Country";
import './Countries.css'


export default function Countries({ countriesPromise }) {

    const [visitedCountries, setVisitedCountries] = useState([]);
    const [visitedFlags, setVisitedFlags] = useState([]);

    const handleVisitedCountries = (country) => {
        console.log('handle visited countries clicked',country);
        const newVisitedCountries = [...visitedCountries,country];
        setVisitedCountries(newVisitedCountries);
    }

    const handleVisitedFlags = (flag) => {
        console.log('visited flags are : ', flag);
        const newVisitedFlags = [...visitedFlags, flag];
        setVisitedFlags(newVisitedFlags);

    }


    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;

    //console.log(countries);
    return (
        <div>
            <h1>Total {countries.length} Countries Details :</h1>
            <h3>Total Country Visited : {visitedCountries.length}</h3>
            <ol>
                {
                    visitedCountries.map(country => <li key={country.cca3.cca3}>
                        {country.name.common}
                    </li>)
                }
            </ol>
            <h3>Visited country flags : {visitedFlags.length}</h3>
            <div className="visited-flags-container">
                {
                    visitedFlags.map((flag,index) =><img src={flag} key={index}></img>)
                }

            </div>
            
            <div className="countries">
                {
                    countries.map(country => <Country      country={country}
                    key={country.cca3.cca3}
                        handleVisitedCountries={handleVisitedCountries}
                        handleVisitedFlags={handleVisitedFlags}>
                    </Country>)
                }
            </div>





        </div>
    )
}
