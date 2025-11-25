 const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const header = document.querySelector('.header');

  // Toggle menu open/close
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
  });

  // Header scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Close menu when clicking outside
  document.addEventListener('click', (event) => {
    // Only close if menu is open
    if (
      nav.classList.contains('active') &&
      !nav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      nav.classList.remove('active');
    }
  });

  // Mobile dropdown toggle
document.querySelector('.dropbtn').addEventListener('click', function (e) {
  e.stopPropagation(); // so it won't close menu immediately
  document.querySelector('.dropdown-content').classList.toggle('active');
});

// Mobile dropdown toggle
const dropBtn = document.querySelector(".dropbtn");
const dropContent = document.querySelector(".dropdown-content");

dropBtn.addEventListener("click", function (e) {
    e.stopPropagation(); // prevents closing menu instantly
    dropContent.classList.toggle("active");
});