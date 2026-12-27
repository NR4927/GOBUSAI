
const buses = [
    {
        name: "Orange Travels",
        type: "AC Sleeper",
        from: "Hyderabad",
        to: "Bangalore",
        time: "9:00 PM",
        price: 1200
    },
    {
        name: "VRL Travels",
        type: "AC Seater",
        from: "Hyderabad",
        to: "Bangalore",
        time: "10:30 PM",
        price: 950
    },
    {
        name: "SRS Travels",
        type: "Non AC Sleeper",
        from: "Hyderabad",
        to: "Bangalore",
        time: "8:00 PM",
        price: 800
    }
];

let selectedBus = null;
let selectedSeats = [];

function searchBuses() {
    const from = document.getElementById("from").value.trim();
    const to = document.getElementById("to").value.trim();

    if (!from || !to) {
        alert("Please enter From and To cities");
        return;
    }

    const results = buses.filter(bus =>
        bus.from.toLowerCase() === from.toLowerCase() &&
        bus.to.toLowerCase() === to.toLowerCase()
    );

    const container = document.getElementById("busResults");

    if (results.length === 0) {
        container.innerHTML = "<p>No demo buses found for this route.</p>";
        return;
    }

    container.innerHTML = "";

    results.forEach((bus, index) => {
        container.innerHTML += `
            <div class="bus-card">
                <div>
                    <h3>${bus.name}</h3>
                    <p>${bus.type}</p>
                    <p>${bus.time}</p>
                </div>

                <div>
                    <h3>₹${bus.price}</h3>
                    <button onclick="selectBus(${index})">
                        Select Bus
                    </button>
                </div>
            </div>
        `;
    });
}

function selectBus(index) {
    const from = document.getElementById("from").value.trim();
    const to = document.getElementById("to").value.trim();

    const results = buses.filter(bus =>
        bus.from.toLowerCase() === from.toLowerCase() &&
        bus.to.toLowerCase() === to.toLowerCase()
    );

    selectedBus = results[index];
    selectedSeats = [];

    document.getElementById("selectedBus").innerText =
        selectedBus.name + " - " + selectedBus.type;

    createSeats();
    updateTotal();

    document.getElementById("booking").scrollIntoView();
}

function createSeats() {
    const container = document.getElementById("seats");
    container.innerHTML = "";

    for (let i = 1; i <= 20; i++) {
        const seat = document.createElement("div");

        seat.className = "seat";
        seat.innerText = i;

        seat.onclick = function() {
            if (seat.classList.contains("selected")) {
                seat.classList.remove("selected");
                selectedSeats = selectedSeats.filter(s => s !== i);
            } else {
                seat.classList.add("selected");
                selectedSeats.push(i);
            }

            updateTotal();
        };

        container.appendChild(seat);
    }
}

function updateTotal() {
    document.getElementById("seatCount").innerText =
        selectedSeats.length;

    const total = selectedBus
        ? selectedSeats.length * selectedBus.price
        : 0;

    document.getElementById("total").innerText = total;
}

function bookTicket() {
    if (!selectedBus || selectedSeats.length === 0) {
        alert("Please select a bus and seats");
        return;
    }

    alert(
        "Booking successful!\n" +
        "Bus: " + selectedBus.name +
        "\nSeats: " + selectedSeats.join(", ") +
        "\nTotal: ₹" + selectedSeats.length * selectedBus.price
    );
}

// Demo AI assistant
function askAI() {
    const question = document.getElementById("question").value;

    if (!question.trim()) return;

    const chat = document.getElementById("chatBox");

    chat.innerHTML += `<p><b>You:</b> ${escapeHTML(question)}</p>`;

    let answer = "I can help you find buses, compare prices and plan your journey.";

    const q = question.toLowerCase();

    if (q.includes("cheap") || q.includes("price")) {
        answer = "Try comparing AC and Non-AC buses to find a lower ticket price.";
    } else if (q.includes("hyderabad")) {
        answer = "We have demo buses from Hyderabad to Bangalore. Search to see them!";
    } else if (q.includes("seat")) {
        answer = "Choose your bus first, then click the available seats.";
    } else if (q.includes("time")) {
        answer = "Compare the departure times displayed on the bus cards.";
    }

    chat.innerHTML += `<p><b>AI:</b> ${answer}</p>`;

    document.getElementById("question").value = "";
    chat.scrollTop = chat.scrollHeight;
}

function escapeHTML(text) {
    return text.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}
