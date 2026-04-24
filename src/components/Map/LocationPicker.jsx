import React, { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import axios from "axios";

const LocationPicker = ({ onLocationSelect }) => {
  const [position, setPosition] = useState(null);
  const [area, setArea] = useState("");
  const [loading, setLoading] = useState(false);
  const mapRef = useRef();

  // Helper to reverse geocode using the backend proxy
  const reverseGeocode = async (lat, lng) => {
    try {
      // Assuming backend proxy is at /api/location/reverse
      const res = await axios.get(`http://localhost:5005/location/reverse?lat=${lat}&lon=${lng}`);
      // Geoapify returns address components
      if (res.data?.data?.features?.length > 0) {
        const address = res.data.data.features[0].properties.formatted;
        setArea(address);
        onLocationSelect({ lat, lng, area: address });
      } else {
        setArea("Unknown Location");
        onLocationSelect({ lat, lng, area: "Unknown Location" });
      }
    } catch (err) {
      console.error(err);
      setArea("Error detecting area");
      onLocationSelect({ lat, lng, area: "Error detecting area" });
    }
  };

  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        setPosition([lat, lng]);
        reverseGeocode(lat, lng);
      },
    });

    return position === null ? null : <Marker position={position}></Marker>;
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setPosition([latitude, longitude]);
        mapRef.current?.flyTo([latitude, longitude], 13);
        reverseGeocode(latitude, longitude);
        setLoading(false);
      },
      (err) => {
        alert("Unable to retrieve your location");
        setLoading(false);
      }
    );
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex justify-between items-center">
        <span className="text-sm">Selected Area: <strong>{area || "None"}</strong></span>
        <button
          type="button"
          onClick={handleDetectLocation}
          className="btn btn-sm btn-primary"
          disabled={loading}
        >
          {loading ? "Detecting..." : "Detect My Location"}
        </button>
      </div>
      <div className="h-64 w-full rounded border overflow-hidden relative">
        {/* Fix leafet icon issue in React */}
        <MapContainer
          center={[20.5937, 78.9629]} // India center roughly
          zoom={4}
          scrollWheelZoom={true}
          style={{ height: "100%", width: "100%" }}
          ref={mapRef}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationMarker />
        </MapContainer>
      </div>
      <p className="text-xs text-base-content/60">Click on the map to pin your location or use the detect button.</p>
    </div>
  );
};

export default LocationPicker;
