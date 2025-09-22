document.addEventListener("DOMContentLoaded", function () {
    const parkingLot = document.getElementById("parking-lot");

    // Razorpay API key
    const razorpayApiKey = "rzp_test_zT7UT7nOeMHkD1";

    // Create parking spaces dynamically
    for (let i = 1; i <= 30; i++) {
        const parkingSpace = document.createElement("div");
        parkingSpace.classList.add("parking-space", "empty");
        parkingSpace.setAttribute("id", `space${i}`);
        parkingSpace.addEventListener("click", () => toggleParkingSpace(i));
        parkingLot.appendChild(parkingSpace);
    }

    // Function to toggle parking space status
    function toggleParkingSpace(spaceNumber) {
        const parkingSpace = document.getElementById(`space${spaceNumber}`);
        if (parkingSpace.classList.contains("empty")) {
            initiatePayment(spaceNumber);
        } else {
            parkingSpace.classList.remove("occupied");
            parkingSpace.classList.add("empty");
            alert(`Parking space ${spaceNumber} is now available.`);
        }
    }

    // Function to initiate Razorpay payment
    function initiatePayment(spaceNumber) {
        const options = {
            key: razorpayApiKey, // Enter your Razorpay API key here
            amount: 50000, // Amount in paise (e.g., 50000 paise = ₹500)
            currency: "INR",
            name: "Parking Lot",
            description: `Booking for parking space ${spaceNumber}`,
            handler: function (response) {
                // Handle successful payment
                const parkingSpace = document.getElementById(`space${spaceNumber}`);
                parkingSpace.classList.remove("empty");
                parkingSpace.classList.add("occupied");
                alert(`Payment successful! Parking space ${spaceNumber} is now occupied.`);
            },
            prefill: {
                name: "Your Name",
                email: "your.email@example.com",
                contact: "9999999999",
            },
            theme: {
                color: "#F37254",
            },
        };

        const razorpay = new Razorpay(options);
        razorpay.open();
    }
});
