const form = document.getElementById("registrationForm");
const fields = ["name", "email", "mobile", "college", "password", "confirm_password"];

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let valid = true;

  fields.forEach(field => {
    const input = document.getElementById(field);
    const errorSpan = document.getElementById(`error-${field.replace("confirm_password", "confirm")}`);
    
    if (input.value.trim() === "") {
      errorSpan.style.display = "inline";
      valid = false;
    } else {
      errorSpan.style.display = "none";
    }
  });

  // Password match check
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirm_password").value.trim();
  const confirmError = document.getElementById("error-confirm");

  if (password !== confirmPassword) {
    confirmError.textContent = "* Passwords do not match";
    confirmError.style.display = "inline";
    valid = false;
  } else if (confirmPassword !== "") {
    confirmError.textContent = "* Required";
    confirmError.style.display = "none";
  }

  if (valid) {
    document.getElementById("successMsg").style.display = "block";
  } else {
    document.getElementById("successMsg").style.display = "none";
  }
});

// Real-time validation
fields.forEach(field => {
  const input = document.getElementById(field);
  const errorSpan = document.getElementById(`error-${field.replace("confirm_password", "confirm")}`);
  
  input.addEventListener("input", () => {
    if (input.value.trim() !== "") {
      errorSpan.style.display = "none";
    }
  });
});
