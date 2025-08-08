
import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { getCountryIndData } from "../../api/postApi";
import { Loader } from "./Loader";

export const CountryDetails = () => {
  const { id } = useParams(); // 

  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    const fetchCountry = async () => {
      try {
        const res = await getCountryIndData(id);
        if (res.status === 200 && res.data.length > 0) {
          setCountry(res.data[0]);
        } else {
          console.error("Country data not found.");
        }
      } catch (error) {
        console.error("Error fetching country data:", error);
      } finally {
        setLoading(false); 
      }
    };

    fetchCountry();
  }, [id]); 

  if (loading) return <Loader />;

  if (!country) return <p>Country data not available.</p>;

  return (
    <section className="card country-details-card container">
      <div className="container-card bg-white-box">
        <div className="country-image grid grid-two-cols">
          <img
            src={country.flags?.svg}
            alt={country.flags?.alt || country.name?.official}
            className="flag"
          />

          <div className="country-content">
            <p className="card-title">{country.name?.official}</p>

            <div className="infoContainer">
              <p>
                <span className="card-description">Native Names:</span>
                {country.name?.nativeName
                  ? Object.values(country.name.nativeName)
                      .map((item) => item.common)
                      .join(", ")
                  : "N/A"}
              </p>

              <p>
                <span className="card-description">Population:</span>
                {country.population?.toLocaleString() || "N/A"}
              </p>

              <p>
                <span className="card-description">Region:</span>
                {country.region || "N/A"}
              </p>

              <p>
                <span className="card-description">Sub Region:</span>
                {country.subregion || "N/A"}
              </p>

              <p>
                <span className="card-description">Capital:</span>
                {country.capital?.join(", ") || "N/A"}
              </p>

              <p>
                <span className="card-description">Top Level Domain:</span>
                {country.tld?.join(", ") || "N/A"}
              </p>

              <p>
                <span className="card-description">Currencies:</span>
                {country.currencies
                  ? Object.values(country.currencies)
                      .map((cur) => cur.name)
                      .join(", ")
                  : "N/A"}
              </p>

              <p>
                <span className="card-description">Languages:</span>
                {country.languages
                  ? Object.values(country.languages).join(", ")
                  : "N/A"}
              </p>
            </div>
          </div>
        </div>

<div className="country-card-backBtn">
    <NavLink to="/country" className="backBtn">
 <button>Go back</button>
    </NavLink>

</div>

      </div>
    </section>
  );
};
