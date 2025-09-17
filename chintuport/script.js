// Toggle menu icon and navbar visibility on click
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
  menuIcon.classList.toggle('bx-x');  // Toggle menu icon animation
  navbar.classList.toggle('active');  // Toggle navbar visibility
};

// Change active navbar links and section animations on scroll
window.onscroll = () => {
  let sections = document.querySelectorAll('section');
  let navLinks = document.querySelectorAll('header nav a');

  sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 100;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');

    if (top >= offset && top < offset + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
      });
      document.querySelector('header nav a[href="#' + id + '"]').classList.add('active');
      sec.classList.add('show-animate');
    } else {
      sec.classList.remove('show-animate');
    }
  });

  // Sticky header toggle
  let header = document.querySelector('header');
  header.classList.toggle('sticky', window.scrollY > 100);

  // Remove menu icon X and hide navbar when scrolling
  menuIcon.classList.remove('bx-x');
  navbar.classList.remove('active');

  // Show animation on footer when scrolled to bottom
  let footer = document.querySelector('footer');
  footer.classList.toggle('show-animate', window.innerHeight + window.scrollY >= document.body.scrollHeight);
};