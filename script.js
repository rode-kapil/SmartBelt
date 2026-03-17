const CHANNEL_ID = "3181229";
const API_KEY = "IYCQGFXORVHE40M1";

const URL = `https://api.thingspeak.com/channels/${CHANNEL_ID}/feeds/last.json?api_key=${API_KEY}`;

function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });
}

function fetchData() {
    fetch(URL)
        .then(res => res.json())
        .then(data => {

            document.getElementById("temperature").innerText =
                data.field1 ? `${data.field1} °C` : "-- °C";

            const lat = data.field2 || "0.0";
            const lon = data.field3 || "0.0";
            document.getElementById("coordinates").innerText =
                `${lat} , ${lon}`;

            document.getElementById("geofence").innerText =
                data.field4 || "--";

            document.getElementById("fire").innerText =
                data.field5 || "--";

            if (data.created_at) {
                document.getElementById("lastUpdated").innerText =
                    formatDate(data.created_at);
            }
        })
        .catch(err => {
            console.error("Error fetching data:", err);
        });
}

// initial load
fetchData();

// auto refresh every 15 seconds
setInterval(fetchData, 15000);
