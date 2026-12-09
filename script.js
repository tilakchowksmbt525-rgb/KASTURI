
// Mobile Menu
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

// Book Table Button
function bookTable() {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
}

// Booking Form
document.getElementById("bookingForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let date = document.getElementById("date").value;
    let guests = document.getElementById("guests").value;

    let message = document.getElementById("message");

    message.innerHTML =
        "🎉 Thank You " + name +
        "! Your booking request has been received for " +
        guests + " on " + date + ".";

    this.reset();
});
