
  $('.owl-carousel').owlCarousel({
    loop: true,
    margin: 10,
    nav: true,
    navText: [
      '<i class="fa-solid fa-arrow-left"></i>',
      '<i class="fa-solid fa-arrow-right"></i>'
    ],
    responsive: {
      0: {
        items: 1
      },
      600: {
        items: 2
      },
      1000: {
        items: 2
      }
    }
  });




//  scroll top button
  window.onscroll = function () {
    const btn = document.getElementById("scrollTopBtn");
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
      btn.classList.remove("d-none");
    } else {
      btn.classList.add("d-none");
    }
  };



// counters
  function animateCount(el, target, duration) {
    let start = 0;
    let startTime = null;

    function updateCount(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const step = Math.min(progress / duration, 1);
      el.innerText = Math.floor(step * target);

      if (step < 1) {
        window.requestAnimationFrame(updateCount);
      } else {
        el.innerText = target;
      }
    }

    requestAnimationFrame(updateCount);
  }

  const counters = document.querySelectorAll('.count');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.innerText);
        animateCount(el, target, 2000);
        observer.unobserve(el); 
      }
    });
  }, { threshold: 1 });

  counters.forEach(counter => {
    observer.observe(counter);
  });




  // validation
  const form = document.querySelector("form");
  const nameInput = form.elements["name"];
  const emailInput = form.elements["email"];
  const subjectInput = form.elements["subject"];
  const messageInput = form.elements["message"];

  function validateName() {
    const value = nameInput.value.trim();
    const error = document.getElementById("nameError");
    if (value === "") {
      error.textContent = "Name is required.";
      return false;
    } else if (value.length < 3) {
      error.textContent = "Name must be at least 3 characters.";
      return false;
    } else {
      error.textContent = "";
      return true;
    }
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    const error = document.getElementById("emailError");
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value === "") {
      error.textContent = "Email is required.";
      return false;
    } else if (!regex.test(value)) {
      error.textContent = "Enter a valid email.";
      return false;
    } else {
      error.textContent = "";
      return true;
    }
  }

  function validateSubject() {
    const value = subjectInput.value.trim();
    const error = document.getElementById("subjectError");
    if (value === "") {
      error.textContent = "Subject is required.";
      return false;
    } else if (value.length < 4) {
      error.textContent = "Subject must be at least 4 characters.";
      return false;
    } else {
      error.textContent = "";
      return true;
    }
  }

  function validateMessage() {
    const value = messageInput.value.trim();
    const error = document.getElementById("messageError");
    if (value === "") {
      error.textContent = "Message is required.";
      return false;
    } else if (value.length < 10) {
      error.textContent = "Message must be at least 10 characters.";
      return false;
    } else {
      error.textContent = "";
      return true;
    }
  }

  // Real-time validation
  nameInput.addEventListener("input", validateName);
  emailInput.addEventListener("input", validateEmail);
  subjectInput.addEventListener("input", validateSubject);
  messageInput.addEventListener("input", validateMessage);

  // On form submit
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let isValid = true;

    if (!validateName()) isValid = false;
    if (!validateEmail()) isValid = false;
    if (!validateSubject()) isValid = false;
    if (!validateMessage()) isValid = false;

    if (isValid) {
      alert("Form is valid!");
      
    }
  });

  


