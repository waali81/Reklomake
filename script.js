// Checkbox: vain yksi valinta
document.querySelectorAll(".kieliCheck").forEach(checkbox => {
  checkbox.addEventListener("change", function() {
    if (this.checked) {
      document.querySelectorAll(".kieliCheck").forEach(other => {
        if (other !== this) other.checked = false;
      });
    }
  });
});

// Lomakkeen validointi
document.getElementById("lomake").addEventListener("submit", function(event) {
  event.preventDefault();

  //tyhjennetään virheet + onnistumisviesti
  document.querySelectorAll(".error").forEach(virheElementti => virheElementti.textContent = "");
  document.getElementById("onnistuiViesti").textContent = "";

  let onValidi = true;

  // Käyttäjä ID
  const userid = document.getElementById("userid").value.trim();
  if (userid.length < 6) {
    document.getElementById("useridError").textContent ="Käyttäjä ID:n tulee olla vähintään 6 merkkiä pitkä.";
    onValidi = false;
  }

  // Salasana, tarkistetaan salasanan vaatimukset
  const password = document.getElementById("salasana").value;

  const minPituus = password.length >= 6;
  const isokirjain = /[A-Z]/.test(password);
  const numero = /[0-9]/.test(password);
  const erikoismerkki = /[!@£$€&%#]/.test(password);

  if (!(minPituus && isokirjain && numero && erikoismerkki)) {
    document.getElementById("salasanaError").textContent =
    "Salasanassa pitää olla vähintään 6 merkkiä, yksi iso kirjain, yksi numero sekä yksi erikoismerkki (!@£$€&%#).";
    onValidi = false;
  }

  // Nimi
  const nimi = document.getElementById("nimi").value.trim();
  if (nimi === "") {
    document.getElementById("nimiError").textContent = "Nimi on pakollinen.";
    onValidi = false;
  }

  // Osoite
  const osoite = document.getElementById("osoite").value.trim();
  if (osoite === "") {
    document.getElementById("osoiteError").textContent = "Osoite on pakollinen.";
    onValidi = false;
  }

  // Maa
  const maa = document.getElementById("maa").value;
  if (maa === "") {
    document.getElementById("maaError").textContent = "Maan valinta on pakollinen.";
    onValidi = false;
  }

  // Sähköposti
  const email = document.getElementById("email").value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //sähköpostin perusmuoto
  if (!emailRegex.test(email)) {
    document.getElementById("emailError").textContent = "Kirjoita oikea sähköposti.";
    onValidi = false;
  }

  // Postinumerossa 5 numeroa
  const zipcode = document.getElementById("postinumero").value.trim();
  if (zipcode.length !== 5 || isNaN(zipcode)) {
    document.getElementById("pnumeroError").textContent = "Postinumeron tulee olla 5 numeroa.";
    onValidi = false;
}

  // Sukupuoli
  const sukupuoli = document.querySelector('input[name="spuoli"]:checked');
  if (!sukupuoli) {
    document.getElementById("spuoliError").textContent = "Valitse sukupuoli.";
    onValidi = false;
  }

  // Kieli
  const kieli = document.querySelector('.kieliCheck:checked');
  if (!kieli) {
    document.getElementById("kieliError").textContent = "Valitse kieli.";
    onValidi = false;
  }

  // Jos lomake täytetty oikein, näytetään onnistumisviesti
  if (onValidi) {
    document.getElementById("onnistuiViesti").textContent = "Lomake täytetty oikein!";
  }
});
