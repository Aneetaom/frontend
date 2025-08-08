

import axios from "axios"

const api = axios.create({
    baseURL:"https://restcountries.com/v3.1"
});

//HTTP GET METHOD

export const getCountryData = () => {
    return api.get("/all?fields=name,population,region,capital,flags");
};


//HTTP GET METHOD get method for the individual country names

export const getCountryIndData = (name) => {
    return api.get(
        // "/all?fields=name,population,region,capital,flags"

        `/name/${name}?fullText=true&fields=name,population,region,subregion,capital,
        tld,currencies,languages,borders,flags`
    );
};