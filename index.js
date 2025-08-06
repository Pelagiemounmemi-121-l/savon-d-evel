  document.getElementById("subscribeBtn").addEventListener("click", function () {
    const emailInput = document.getElementById("newsletterEmail");
    const message = document.getElementById("message");
    const email = emailInput.value.trim();

    // Vérification de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      message.innerHTML = "<span style='color: red;'>Veuillez entrer un email valide.</span>";
      return;
    }

    // Récupération des emails existants
    let emails = JSON.parse(localStorage.getItem("newsletterEmails")) || [];

    // Vérification de doublon
    if (emails.includes(email)) {
      message.innerHTML = "<span style='color: orange;'>Cet email est déjà inscrit.</span>";
      return;
    }

    // Enregistrement
    emails.push(email);
    localStorage.setItem("newsletterEmails", JSON.stringify(emails));
    message.innerHTML = "<span style='color: green;'>Merci pour votre inscription !</span>";
    emailInput.value = "";
  });



  (function(){
    emailjs.init("  t3pKLOugIuZ4TnA8y"); // Remplace par ton User ID EmailJS
  })();

  document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const status = document.getElementById("form-status");

    if (!name || !email || !message) {
      status.textContent = "Veuillez remplir tous les champs.";
      status.style.color = "red";
      return;
    }

    const templateParams = {
      from_name: name,
      from_email: email,
      message: message
    };
 

    emailjs.send("service_2mnapyp ", " template_2n8gr6w", templateParams)
      .then(function(response) {
        status.textContent = "Message envoyé avec succès !";
        status.style.color = "green";
        document.getElementById("contact-form").reset();
      }, function(error) {
        status.textContent = "Erreur lors de l'envoi. Réessayez.";
        status.style.color = "red";
      });
  });
