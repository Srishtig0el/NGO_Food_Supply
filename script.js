function showAlert() {
  alert("Join us in reducing food waste and feeding those in need.");
}

document.getElementById("donationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const location = document.getElementById("location").value;
  const food = document.getElementById("food").value;

  const response = `
    <p>Thank you, <strong>${name}</strong>! 
    Your donation of <strong>${food}</strong> at <strong>${location}</strong> is received.</p>
  `;
  document.getElementById("response").innerHTML = response;

  this.reset();
});
