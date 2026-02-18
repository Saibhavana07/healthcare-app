import React, { useState } from "react";

export default function LocationSharing() {
  const [coords, setCoords] = useState(null);
  const [error, setError] = useState("");

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        setCoords({ latitude, longitude });
        setError("");
      },
      () => {
        setError("Permission denied");
      }
    );
  };

  return (
    <div className="p-6 text-white">
      <h2 className="text-2xl font-bold mb-4">🏥 Nearby Hospitals</h2>

      <button
        onClick={getLocation}
        className="bg-pink-500 px-4 py-2 rounded-lg"
      >
        Find Nearby Hospitals
      </button>

      {coords && (
        <div className="mt-4">
          <a
            href={`https://www.google.com/maps/search/hospitals/@${coords.latitude},${coords.longitude},14z`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 underline"
          >
            View Nearby Hospitals on Google Maps
          </a>
        </div>
      )}

      {error && <p className="text-red-400 mt-3">{error}</p>}
    </div>
  );
}
