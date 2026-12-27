import { useParams } from "react-router-dom";
import destinations from "../data/destinations";
import "../styles/destinationdetails.css";

function DestinationDetails() {
  const { desti } = useParams();

  const destination = destinations.find((item) => item.desti === desti);

  if (!destination) {
    return <h2>Destination Not Found</h2>;
  }

  return (
    <>
      <div className="destination-detail">
        {/* Destination Information */}
        <div className="destination-content">
          <h1>{destination.name}</h1>

          <p>{destination.desc}</p>
          
          <h4>Trip Duration : {destination.duration}</h4>

          {/* Destination Images */}
          <img
            src={destination.img}
            alt={destination.name}
            className="main-image"
          />

          <div className="gallery">
            {destination.gallery?.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${destination.name} ${index + 1}`}
              />
            ))}
          </div>

          {/* Includes */}
          <h3>What's Included</h3>

          <div className="include-list">
            {destination.includes?.map((item, index) => (
              <p key={index}>✅ {item}</p>
            ))}
          </div>

          {/* Excludes */}
          <h3>What's Excluded</h3>

          <div className="exclude-list">
            {destination.exclude?.map((item, index) => (
              <p key={index}>❌ {item}</p>
            ))}
          </div>

          <h2> Price Details ₹{destination.price}</h2>

          <div>
            <button className="book-trip-btn"> Book your Trip</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default DestinationDetails;
