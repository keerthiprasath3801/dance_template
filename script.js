// ===== script.js =====
document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const mobileMenu = document.getElementById('mobile-menu');
  const navMenu = document.getElementById('nav-menu');

  if (mobileMenu && navMenu) {
    mobileMenu.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      // Optional: animate hamburger to X (simple)
      const bars = this.querySelectorAll('.bar');
      bars.forEach(bar => bar.classList.toggle('change'));
    });
  }

  // Smooth scroll for navigation links
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href'); // e.g., #about
      if (targetId === '#') return;
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        // Close mobile menu if open
        if (navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          // reset hamburger
          document.querySelectorAll('.bar').forEach(bar => bar.classList.remove('change'));
        }
        // offset for fixed navbar
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const elementPosition = targetSection.offsetTop - navbarHeight;
        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Optional: active link highlighting on scroll (simple version)
  window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY + document.querySelector('.navbar').offsetHeight + 10;
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;
      const correspondingLink = document.querySelector(`.nav-link[href="#${section.id}"]`);
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        if (correspondingLink) {
          document.querySelectorAll('.nav-link').forEach(link => link.style.color = '');
          correspondingLink.style.color = '#c9a959';
        }
      } else {
        if (correspondingLink) {
          correspondingLink.style.color = '';
        }
      }
    });
  });
});