// Attend que le document HTML soit prêt avant d'accéder aux éléments du DOM
document.addEventListener("DOMContentLoaded", () => {
  // Récupère le formulaire de contact et chacun de ses champs
  const form = document.querySelector("form");
  if (!form) return;

  const nomInput = document.getElementById("nom");
  const emailInput = document.getElementById("email");
  const objetInput = document.getElementById("objet");
  const messageInput = document.getElementById("message");

  // Motif de vérification d'une adresse email (texte@domaine.extension)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Affiche un message d'erreur Bootstrap (.invalid-feedback) sous un champ invalide
  function showError(input, message) {
    removeError(input);

    // Ajoute la classe Bootstrap qui encadre le champ en rouge
    input.classList.add("is-invalid");

    // Crée l'élément texte d'erreur juste après le champ
    const feedback = document.createElement("div");
    feedback.className = "invalid-feedback";
    feedback.dataset.feedbackFor = input.id;
    feedback.textContent = message;

    input.insertAdjacentElement("afterend", feedback);
  }

  // Supprime l'état et le message d'erreur d'un champ
  function removeError(input) {
    input.classList.remove("is-invalid");
    const existingFeedback = input.parentElement.querySelector(
      `[data-feedback-for="${input.id}"]`
    );
    if (existingFeedback) {
      existingFeedback.remove();
    }
  }

  // Vérifie tous les champs et renvoie true si le formulaire est valide
  function validateInputs() {
    let valid = true;

    // .trim() retire les espaces inutiles au début et à la fin de la saisie
    const nom = nomInput.value.trim();
    const email = emailInput.value.trim();
    const objet = objetInput.value.trim();
    const message = messageInput.value.trim();

    if (nom.length < 2) {
      showError(nomInput, "Veuillez saisir votre nom (2 caractères minimum).");
      valid = false;
    } else {
      removeError(nomInput);
    }

    if (!emailPattern.test(email)) {
      showError(emailInput, "Veuillez saisir une adresse email valide.");
      valid = false;
    } else {
      removeError(emailInput);
    }

    if (objet.length < 2) {
      showError(objetInput, "Veuillez indiquer l'objet de votre demande.");
      valid = false;
    } else {
      removeError(objetInput);
    }

    if (message.length < 10) {
      showError(
        messageInput,
        "Veuillez rédiger un message d'au moins 10 caractères."
      );
      valid = false;
    } else {
      removeError(messageInput);
    }

    return valid;
  }

  // Efface l'erreur d'un champ dès que l'utilisateur commence à le corriger
  [nomInput, emailInput, objetInput, messageInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (input.classList.contains("is-invalid")) {
        removeError(input);
      }
    });
  });

  // Protège l'affichage du nom contre l'injection de balises HTML (XSS)
  function escapeHtml(text) {
    const helper = document.createElement("div");
    helper.textContent = text;
    return helper.innerHTML;
  }

  // Affiche une alerte Bootstrap verte (.alert-success) de confirmation
  function displayConfirmation(nom) {
    const previousAlert = form.parentElement.querySelector(".alert-success");
    if (previousAlert) {
      previousAlert.remove();
    }

    const confirmation = document.createElement("div");
    confirmation.className = "alert alert-success mt-3";
    confirmation.setAttribute("role", "alert");
    confirmation.innerHTML = `
      <strong>Merci ${escapeHtml(nom)} !</strong> Votre message a bien été pris en compte.
    `;

    form.insertAdjacentElement("afterend", confirmation);
    form.reset();
  }

  // Intercepte l'envoi du formulaire pour exécuter la validation en JavaScript
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (validateInputs()) {
      const nomSaisi = nomInput.value.trim();
      displayConfirmation(nomSaisi);
    } else {
      // Place le curseur sur le premier champ comportant une erreur
      const firstInvalidField = form.querySelector(".is-invalid");
      if (firstInvalidField) {
        firstInvalidField.focus();
      }
    }
  });
});