const nameInput = document.getElementById("name");
const nameError = document.getElementById("name-error");

// REAL-TIME validation (while typing)
nameInput.addEventListener("input", function () {
  if (nameInput.value.trim() === "") {
    nameError.textContent = "⚠ Name is required";
    nameError.className = "error";
  } else {
    nameError.textContent = "✔ Looks good";
    nameError.className = "success";
  }
});

// FORM validation on submit
function validateForm() {
  let valid = true;

  if (nameInput.value.trim() === "") {
    nameError.textContent = "⚠ Name is required";
    nameError.className = "error";
    valid = false;
  }

  return valid;
}

}