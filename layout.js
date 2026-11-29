
const pages = [
  ["Home", "index.html"],
  ["About Us", "about.html"],
  ["Our Team", "team.html"],
  ["The Canoe", "canoe.html"],
  ["Competition & Portfolio", "competition.html"],
  ["Sponsors", "sponsors.html"],
  ["Newsletter", "newsletter.html"],
  ["Contact Us", "contact.html"],
  ["Join Us", "join.html"]
];

const currentPage = location.pathname.split("/").pop();

document.getElementById("site-header").innerHTML = `
<header class="shared-header">
  <div class="shared-nav">
    <a href="index.html">
      <img src="assets/images/mcgill_concrete_canoe_logo.jpg"
           alt="McGill Concrete Canoe Logo">
    </a>
    <nav>
      ${pages.map(([name, url]) => `
        <a href="${url}"
           class="${url === currentPage ? 'current' : ''}
           ${url === 'join.html' ? 'join-link' : ''}">
          ${name}
        </a>
      `).join("")}
    </nav>
  </div>
</header>
`;

document.getElementById("site-footer").innerHTML = `
<footer class="shared-footer">
  <div class="footer-columns">
    <div>
      <h3>McGill Concrete Canoe</h3>
      <p>Designing. Building. Racing.</p>
      <p>Student Engineering Design Team<br>
      McGill University<br>
      Montréal, Québec, Canada</p>
    </div>

    <div>
      <h3>Explore</h3>
      <a href="about.html">About Us</a>
      <a href="team.html">Our Team</a>
      <a href="canoe.html">The Canoe</a>
      <a href="competition.html">Competition</a>
      <a href="newsletter.html">Newsletter</a>
    </div>

    <div>
      <h3>Get Involved</h3>
      <a href="join.html">Join Our Team</a>
      <a href="sponsors.html">Become a Sponsor</a>
      <a href="contact.html">Contact Us</a>
    </div>

    <div>
      <h3>Stay Connected</h3>
      <a href="mailto:concrete.canoe@mcgilleus.ca">
        concrete.canoe@mcgilleus.ca
      </a>
      <a href="https://www.instagram.com/mcgillconcretecanoe/"
         target="_blank" rel="noopener noreferrer">
        Instagram: @mcgillconcretecanoe
      </a>
    </div>
  </div>

  <div class="footer-bottom">
    © 2026 McGill Concrete Canoe. All rights reserved.
  </div>
</footer>
`;
