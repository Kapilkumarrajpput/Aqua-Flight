function startVoice() {
    if (!('webkitSpeechRecognition' in window)) {
        alert("Voice recognition not supported. Use Chrome.");
        return;
    }

    const recognition = new webkitSpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.start();
    console.log("🎤 Listening...");

    recognition.onresult = function (event) {
        let text = event.results[0][0].transcript.toLowerCase();
        console.log("Voice Input:", text);

        if (text.includes("delhi")) setFrom("DEL", "Delhi");
        if (text.includes("mumbai")) setTo("BOM", "Mumbai");
        if (text.includes("kolkata")) setTo("CCU", "Kolkata");
        if (text.includes("chennai")) setTo("MAA", "Chennai");
        if (text.includes("dubai")) setTo("DXB", "Dubai");

        if (text.includes("one way")) document.querySelector("#one-way").checked = true;
        if (text.includes("round trip") || text.includes("return")) {
            document.querySelector("#round-trip").checked = true;
        }

        if (typeof trip_type === "function") {
            trip_type();
        }

        if (text.includes("economy")) document.querySelector("#SeatType").value = "economy";
        if (text.includes("business")) document.querySelector("#SeatType").value = "business";
        if (text.includes("first")) document.querySelector("#SeatType").value = "first";
    };

    recognition.onerror = function (event) {
        console.error("Mic error:", event.error);
        alert("Mic Error: " + event.error);
    };
}
recognition.onresult = function (event) {
    let text = event.results[0][0].transcript.toLowerCase();
    console.log("Voice Input:", text);

    // ===== CITY MAP =====
    const cities = {
        delhi: { code: "DEL", name: "Delhi" },
        mumbai: { code: "BOM", name: "Mumbai" },
        kolkata: { code: "CCU", name: "Kolkata" },
        chennai: { code: "MAA", name: "Chennai" },
        dubai: { code: "DXB", name: "Dubai" }
    };

    // ===== FROM & TO =====
    if (text.includes("from")) {
        for (let city in cities) {
            if (text.includes(city)) {
                setFrom(cities[city].code, cities[city].name);
                break;
            }
        }
    }

    if (text.includes("to")) {
        for (let city in cities) {
            if (text.includes(city)) {
                setTo(cities[city].code, cities[city].name);
                break;
            }
        }
    }

    // ===== TRIP TYPE =====
    if (text.includes("round")) {
        document.querySelector("#round-trip").checked = true;
    } else {
        document.querySelector("#one-way").checked = true;
    }

    if (typeof trip_type === "function") trip_type();

    // ===== SEAT TYPE =====
    if (text.includes("economy")) document.querySelector("#SeatType").value = "economy";
    if (text.includes("business")) document.querySelector("#SeatType").value = "business";
    if (text.includes("first")) document.querySelector("#SeatType").value = "first";
};
