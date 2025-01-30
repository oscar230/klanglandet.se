import './Map.css';
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import React, { useEffect, useState } from "react";

function Map() {
    const [geoJsonData, setGeoJsonData] = useState(null);

    // Load GeoJSON Data
    useEffect(() => {
        fetch("/map.geojson")
            .then(response => response.json())
            .then(data => setGeoJsonData(data))
            .catch(error => console.error("Error loading GeoJSON:", error));
    }, []);

    return (
        <MapContainer
            center={[59.74377, 13.67443]} // Updated coordinates
            zoom={15} // Rounded zoom to an integer
            style={{
                width: "100%",
                height: "100%",
                position: "absolute",
                top: 0,
                left: 0
            }}
        >
            {/* Satellite Tile Layer */}
            <TileLayer
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                attribution="© Esri, Maxar, Earthstar Geographics"
            />

            {/* Load GeoJSON Data */}
            {geoJsonData && <GeoJSON data={geoJsonData} />}
        </MapContainer>
    );
}

export default Map;