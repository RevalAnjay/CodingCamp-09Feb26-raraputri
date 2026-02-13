function showWelcomeMessage() {
  const welcomeElement = document.getElementById("welcomeMessage");

  let userName = localStorage.getItem("userName");

  if (!userName) {
    userName = prompt("Hello! What's your name?");

    if (!userName || userName.trim() === "") {
      userName = "Guest";
    } else {
      localStorage.setItem("userName", userName.trim());
    }
  }

  welcomeElement.textContent = `Hi ${userName}, Welcome to Mini Project Rara!`;

  const originalText = welcomeElement.textContent;
  welcomeElement.textContent = "";

  let i = 0;
  const typingEffect = setInterval(() => {
    if (i < originalText.length) {
      welcomeElement.textContent += originalText.charAt(i);
      i++;
    } else {
      clearInterval(typingEffect);
    }
  }, 50);
}

document.addEventListener("DOMContentLoaded", function () {
  showWelcomeMessage();

  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".section");

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      navLinks.forEach((nav) => nav.classList.remove("active"));

      this.classList.add("active");
      sections.forEach((section) => section.classList.remove("active"));
      const targetSection = this.getAttribute("data-section");
      document.getElementById(targetSection).classList.add("active");
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      const logo = document.getElementById("logo");
      logo.style.animation = "none";
      setTimeout(() => {
        logo.style.animation = "pulse 2s infinite";
      }, 10);
    });
  });

  const contactForm = document.getElementById("contactForm");
  const tableBody = document.getElementById("tableBody");

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("messageInput").value.trim();

    if (!name || !email || !subject || !message) {
      alert("Tolong Diisi Semua Field!");
      return;
    }

    const newRow = document.createElement("tr");

    newRow.innerHTML = `
            <td>${name}</td>
            <td>${email}</td>
            <td>${subject}</td>
            <td>${message}</td>
        `;

    tableBody.prepend(newRow);

    contactForm.reset();

    showNotification("Message sent successfully!", "success");

    setTimeout(() => {
      newRow.style.backgroundColor = "rgba(102, 234, 102, 0.2)";
    }, 100);

    setTimeout(() => {
      newRow.style.backgroundColor = "";
    }, 2000);
  });

  const observerOptions = {
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  document
    .querySelectorAll(
      ".animate-slide-left, .animate-slide-right, .animate-fade-up, .animate-zoom-in",
    )
    .forEach((element) => {
      element.style.opacity = "0";
      element.style.transform = "translateY(30px)";
      observer.observe(element);
    });

  const logo = document.getElementById("logo");
  logo.addEventListener("click", function () {
    navLinks.forEach((nav) => nav.classList.remove("active"));
    navLinks[0].classList.add("active");

    sections.forEach((section) => section.classList.remove("active"));
    document.getElementById("home").classList.add("active");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});

function showNotification(message, type) {
  const notification = document.createElement("div");
  notification.textContent = message;
  notification.style.position = "fixed";
  notification.style.top = "20px";
  notification.style.right = "20px";
  notification.style.padding = "15px 30px";
  notification.style.borderRadius = "8px";
  notification.style.color = "white";
  notification.style.fontWeight = "600";
  notification.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.3)";
  notification.style.zIndex = "9999";
  notification.style.transform = "translateX(400px)";
  notification.style.transition = "transform 0.3s ease";

  if (type === "success") {
    notification.style.background =
      "linear-gradient(135deg, #10b981 0%, #059669 100%)";
  } else {
    notification.style.background =
      "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)";
  }

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  setTimeout(() => {
    notification.style.transform = "translateX(400px)";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

document.addEventListener("DOMContentLoaded", function () {
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  portfolioItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
  });

  const profileCards = document.querySelectorAll(".profile-card");

  profileCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.15}s`;
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const ctaButton = document.querySelector(".cta-button");

  if (ctaButton) {
    ctaButton.addEventListener("mouseenter", function () {
      this.innerHTML = "✨ Learn More ✨";
    });

    ctaButton.addEventListener("mouseleave", function () {
      this.innerHTML = "Learn More";
    });
  }
});
