window.addEventListener("DOMContentLoaded", function () {
    const deliveryOptions = document.getElementsByName("delivery");
    const addressField = document.getElementById("addressField");
    const form = document.getElementById("donationForm");
    const errorMessage = document.getElementById("errorMessage");

    const clothing = document.getElementById("clothing");
    const region = document.getElementById("region");
    const street = document.getElementById("street");
    const plz = document.getElementById("plz");
    const city = document.getElementById("city");

    function cleanInput(value) {
        return value.trim();
    }

    function hasSuspiciousCode(value) {
        const pattern = /<|>|script|onerror|onload|onclick|javascript:/i;
        return pattern.test(value);
    }

    function isValidZipCode(value) {
        return /^[0-9]{5}$/.test(value);
    }

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove("d-none");
        errorMessage.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    function hideError() {
        errorMessage.textContent = "";
        errorMessage.classList.add("d-none");
    }

    for (let i = 0; i < deliveryOptions.length; i++) {
        deliveryOptions[i].addEventListener("change", function () {
            hideError();

            if (this.value === "pickup" && this.checked) {
                addressField.style.display = "block";
            } else if (this.value === "office" && this.checked) {
                addressField.style.display = "none";
            }
        });
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        hideError();

        const delivery = document.querySelector('input[name="delivery"]:checked').value;
        const clothingValue = cleanInput(clothing.value);
        const regionValue = cleanInput(region.value);
        const streetValue = cleanInput(street.value);
        const plzValue = cleanInput(plz.value);
        const cityValue = cleanInput(city.value);

        if (delivery === "pickup") {
            if (streetValue === "" || plzValue === "" || cityValue === "") {
                showError("Bitte füllen Sie Straße, Postleitzahl und Ort vollständig aus.");
                return;
            }

            if (
                hasSuspiciousCode(streetValue) ||
                hasSuspiciousCode(plzValue) ||
                hasSuspiciousCode(cityValue)
            ) {
                showError("Die Eingabe enthält ungültige Zeichen oder verdächtigen Code.");
                return;
            }

            if (!isValidZipCode(plzValue)) {
                showError("Bitte geben Sie eine gültige fünfstellige Postleitzahl ein.");
                return;
            }

            if (!plzValue.startsWith("80")) {
                showError("Die Abholung ist nur im Raum München möglich. Bitte geben Sie eine Postleitzahl ein, die mit 80 beginnt.");
                return;
            }
        }

        localStorage.setItem("clothing", clothingValue);
        localStorage.setItem("region", regionValue);
        localStorage.setItem("delivery", delivery);
        localStorage.setItem("street", streetValue);
        localStorage.setItem("plz", plzValue);
        localStorage.setItem("city", cityValue);

        window.location.href = "confirmation.html";
    });
});