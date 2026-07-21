document.getElementById('contactForm').addEventListener('submit', function (event) {
  
  event.preventDefault();

  
  const nameInput = document.getElementById('FullName').value.trim();
  const emailInput = document.getElementById('Email').value.trim();
  const phoneInput = document.getElementById('Phone').value.trim();

  
  clearErrors();

  let isValid = true;

  
  const nameRegex = /^[A-Za-z\s]+$/;
  if (!nameInput) {
    showError('nameError', 'Name is required.');
    isValid = false;
  } else if (!nameRegex.test(nameInput)) {
    showError('nameError', 'Name must contain letters and spaces only.');
    isValid = false;
  }

  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput) {
    showError('emailError', 'Email address is required.');
    isValid = false;
  } else if (!emailRegex.test(emailInput)) {
    showError('emailError', 'Please enter a valid email address.');
    isValid = false;
  }

  
  const phoneRegex = /^\+?[0-9\s\-\(\)]{7,15}$/;
  if (!phoneInput) {
    showError('phoneError', 'Phone number is required.');
    isValid = false;
  } else if (!phoneRegex.test(phoneInput)) {
    showError('phoneError', 'Please enter a valid phone number (7-15 digits).');
    isValid = false;
  }

  
  if (isValid) {
    alert('Form submitted successfully!');
    
  }
});

function showError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.style.color = 'red';
  }
}


function clearErrors() {
  const errorElements = document.querySelectorAll('.error-message');
  errorElements.forEach((el) => (el.textContent = ''));
}
const form = document.getElementById('contactForm');
const result = document.getElementById('result');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  result.innerHTML = "Sending...";

  const formData = new FormData(form);
  const object = Object.fromEntries(formData);
  const json = JSON.stringify(object);

  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: json
  })
  .then(async (response) => {
    let jsonResponse = await response.json();
    if (response.status == 200) {
      result.innerHTML = "Form submitted successfully!";
      result.style.color = "green";
      form.reset(); // Clear input fields
    } else {
      result.innerHTML = jsonResponse.message;
      result.style.color = "red";
    }
  })
  .catch(error => {
    console.error(error);
    result.innerHTML = "Something went wrong. Please try again.";
    result.style.color = "red";
  });
});