document.addEventListener('DOMContentLoaded', function() {
  // Enable click toggle for submenu (for mobile)
  document.querySelectorAll('.dropdown-submenu .dropdown-toggle').forEach(function(element) {
    element.addEventListener('click', function(e) {
      if (window.innerWidth < 992) { // Only on mobile
        e.preventDefault();
        e.stopPropagation();
        let submenu = this.nextElementSibling;
        if (submenu && submenu.classList.contains('dropdown-menu')) {
          submenu.classList.toggle('show');
        }
      }
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const aboutLink = document.getElementById('about-us-link');
  const aboutSection = document.getElementById('about-us');

  if (aboutLink && aboutSection) {
    aboutLink.addEventListener('click', (e) => {
      e.preventDefault(); // prevent default jump
      aboutSection.scrollIntoView({
        behavior: 'smooth', // smooth scrolling
        block: 'center'     // center the section vertically
      });
    });
  }
});


document.addEventListener('DOMContentLoaded', () => {
  const aboutLink = document.getElementById('director-link');
  const aboutSection = document.getElementById('director');

  if (aboutLink && aboutSection) {
    aboutLink.addEventListener('click', (e) => {
      e.preventDefault(); // prevent default jump
      aboutSection.scrollIntoView({
        behavior: 'smooth', // smooth scrolling
        block: 'center'     // center the section vertically
      });
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // Only apply if on the homepage
  if (window.location.pathname.endsWith('index.html')) {
    document.querySelectorAll('a[href="#about-us"], a[href="#director"]').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const id = link.getAttribute('href').substring(1);
        const section = document.getElementById(id);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // Check if there's a hash in the URL
  const hash = window.location.hash;
  if (hash) {
    const section = document.querySelector(hash);
    if (section) {
      // Scroll the section to the center of the viewport
      section.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  // Optional: smooth scroll when clicking links on the same page
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const id = link.getAttribute('href').substring(1);
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'center' });
        history.pushState(null, '', `#${id}`); // update URL
      }
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for anchor links on the page
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const id = link.getAttribute('href').substring(1);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        history.pushState(null, '', `#${id}`); // update URL without jumping
      }
    });
  });

  // If page loaded with a hash (from another page)
  const hash = window.location.hash;
  if (hash) {
    const target = document.querySelector(hash);
    if (target) {
      // Timeout ensures page fully renders before scrolling
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 50);
    }
  }
});
