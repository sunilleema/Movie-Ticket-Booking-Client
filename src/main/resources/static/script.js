
// LOGIN
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        showPage("movies");
    } else {
        document.getElementById("message").innerText =
            "Invalid username or password";
    }
}


// CHANGE PAGE
function showPage(page) {
    document.getElementById("login").hidden = true;
    document.getElementById("movies").hidden = true;
    document.getElementById("theatre").hidden = true;
    document.getElementById("seatsPage").hidden = true;

    document.getElementById(page).hidden = false;
}


// BOOKING DATA
let selectedSeats = [];
let bookedSeats = ["A3", "B5", "C2", "D7", "E4", "F6", "G1", "H8"];

let price = 150;

let gst = 18;


// OPEN SEAT PAGE
function openSeats() {
    selectedSeats = [];
    document.getElementById("ticket").innerHTML = "";

    showPage("seatsPage");
    generateSeats();
}


// GENERATE SEATS
function generateSeats() {
    let layout = document.getElementById("seatLayout");
    layout.innerHTML = "";

    for (let i = 0; i < 8; i++) {
        let row = String.fromCharCode(65 + i);
        let rowDiv = document.createElement("div");

        rowDiv.className = "seat-row";

        for (let j = 1; j <= 8; j++) {
            if (j === 5) {
                let gap = document.createElement("span");
                gap.className = "aisle";
                rowDiv.appendChild(gap);
            }

            let name = row + j;
            let seat = document.createElement("button");

            seat.innerText = name;
            seat.className = "seat";

            if (bookedSeats.includes(name)) {
                seat.classList.add("booked");
                seat.disabled = true;
            } else {
                if (selectedSeats.includes(name)) {
                    seat.classList.add("selected");
                }

                seat.onclick = function() {
                    selectSeat(name);
                };
            }

            rowDiv.appendChild(seat);
        }

        layout.appendChild(rowDiv);
    }

    updatePrice();
}


// SELECT SEAT
function selectSeat(name) {
    if (selectedSeats.includes(name)) {
        selectedSeats = selectedSeats.filter(s => s !== name);
    } else {
        selectedSeats.push(name);
    }

    document.getElementById("ticket").innerHTML = "";
    generateSeats();
}


// CALCULATE PRICE
function updatePrice() {

    let subtotal = selectedSeats.length * price;
    let gstAmount = subtotal * gst / 100;
    let total = subtotal + gstAmount;

    document.getElementById("seatInfo").innerText =
        "Selected Seats: " + (selectedSeats.join(", ") || "None");

    document.getElementById("total").innerText =
        "Total: ₹" + total.toFixed(2);
}


// CONFIRM BOOKING

function bookTickets() {

    if (selectedSeats.length === 0) {
        alert("Please select seats");
        return;
    }

    let seats = [...selectedSeats];

    let movie = document.getElementById("movie").value;
    let theatre = document.getElementById("cinema").value;
    let time = document.getElementById("time").value;

    // Calculate ticket amount and GST
	let subtotal = seats.length * price;
	let gstAmount = subtotal * gst / 100;
	let total = subtotal + gstAmount;

    bookedSeats.push(...seats);

    document.getElementById("ticket").innerHTML = `
        <h2>Booking Successful!</h2>

        <p>Movie: ${movie}</p>
        <p>Theatre: ${theatre}</p>
        <p>Time: ${time}</p>
        <p>Seats: ${seats.join(", ")}</p>
        <p>Tickets: ${seats.length}</p>

        <hr>

		<p>Ticket Price: ₹${price.toFixed(2)}</p>
		<p>Subtotal: ₹${subtotal.toFixed(2)}</p>
		<p>GST (18%): ₹${gstAmount.toFixed(2)}</p>
		<h3>Total Amount: ₹${total.toFixed(2)}</h3>

        <button onclick="window.print()">Print Ticket</button>
    `;

    selectedSeats = [];
    generateSeats();
}
