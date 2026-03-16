import React, { useState } from 'react';
import './Country.css';

const Country = ({country, handleVisitedCountries}) => {
    const [visited, setVisited] = useState(false);
    // console.log(country.languages)
    const handleVisited = () =>{
        // console.log('button click')

        // eta diyeu kora jay (1)
        // if (visited){
        //     setVisited (false)
        // }else{
        //     setVisited (true)
        // }

        // Eta diyeu kora jay (2)
        setVisited(!visited)
        handleVisitedCountries(country)
    }

    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt}/>

            <h2>Name: {country.name.common} </h2>

            <p>Population: {country.population.population}</p>

            <p>Area: {country.area.area} {country.area.area > 300000 ? "Big Country" : 'Small Country'} </p>
            <p>language: {Object.values (country.languages.languages) [0] }</p>
            <button onClick={handleVisited} className='btn'>{visited ? 'Visited' : 'Not Visited'}</button>
            
        </div>
    );
};

export default Country;