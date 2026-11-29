
const captains = [
  {
    name: "Thomas Hoffman",
    role: "Team Co-Captain",
    program: "U4 · Mechanical Engineering",
    image: "Thomas Hoffman Team Captain"
  },
  {
    name: "Alina Armbruster",
    role: "Team Co-Captain",
    program: "U4 · Civil Engineering",
    image: "Alina Armbruster Team Captain"
  },
  {
    name: "Henry Thompson",
    role: "HDSA Captain",
    program: "U1 · Civil Engineering",
    image: "Henry Thompson HDSA Captain"
  },
  {
    name: "Nathan Molho",
    role: "HDSA Captain",
    program: "U1 · Materials Engineering",
    image: "Nathan Molho HDSA Captain"
  },
  {
    name: "Kate Feghali",
    role: "Mixing Captain",
    program: "U1 · Chemical Engineering",
    image: "Kate Feghali Mixing Captain"
  },
  {
    name: "Olivia Zaccagnini",
    role: "Mixing Captain",
    program: "U4 · Civil Engineering",
    image: "Olivia Zaccagnini Mixing co captain"
  },
  {
    name: "McKenzie Sprinkhuysen",
    role: "Construction Captain",
    program: "U2 · Civil Engineering",
    image: "McKenzie Sprinkhuysen Construction Captain"
  },
  {
    name: "Anna Murr",
    role: "Construction Captain",
    program: "U2 · Chemical Engineering",
    image: "Anna Murr Construction Captain"
  },
  {
    name: "Lucas Korzeniowski",
    role: "Paddling Captain",
    program: "U1 · Materials Engineering",
    image: "Lucas Korzeniowski Paddling Captain"
  },
  {
    name: "Jade Volluet",
    role: "Paddling Captain",
    program: "U2 · Materials Engineering",
    image: "Jade Volluet Paddling Captain"
  },
  {
    name: "Xin-En Tan",
    role: "Business Captain",
    program: "U1 · Chemical Engineering",
    image: "Xin-En Tan Business Captain"
  },
  {
    name: "Amber Nguyen",
    role: "Project Management Captain",
    program: "U2 · Chemical Engineering",
    image: "Amber Nguyen Project management captain"
  },
  {
    name: "Argho Chowdhury",
    role: "Communications Captain",
    program: "U1 · Chemical Engineering",
    image: "Argho Chowdhury Communications Captain"
  },
  {
    name: "Angelin Hou",
    role: "Aesthetics Captain",
    program: "U3 · Architecture",
    image: "Angelin Hou Aesthetic Captain"
  }
];

const subteams = [
  {
    id: "hdsa",
    name: "HDSA",
    symbol: "📐",
    short: "Engineering the shape and structure of our canoe.",
    description: "The Hull Design and Structural Analysis subteam develops the canoe's geometry and evaluates its structural performance, stability and efficiency.",
    leads: "Henry Thompson and Nathan Molho"
  },
  {
    id: "mixing",
    name: "Mixing",
    symbol: "🧪",
    short: "Developing concrete that is lightweight and strong.",
    description: "The Mixing subteam develops and tests concrete formulations, investigating material properties, density, strength and durability to create a suitable competition mix.",
    leads: "Kate Feghali and Olivia Zaccagnini"
  },
  {
    id: "construction",
    name: "Construction",
    symbol: "🛠️",
    short: "Turning engineering designs into a real canoe.",
    description: "The Construction subteam brings the canoe to life through mould preparation, casting, reinforcement, finishing and hands-on manufacturing.",
    leads: "McKenzie Sprinkhuysen and Anna Murr"
  },
  {
    id: "paddling",
    name: "Paddling",
    symbol: "🛶",
    short: "Taking our engineering from land to water.",
    description: "The Paddling subteam trains on the water, develops paddling techniques and prepares the team for competition races.",
    leads: "Lucas Korzeniowski and Jade Volluet"
  },
  {
    id: "aesthetics",
    name: "Aesthetics",
    symbol: "🎨",
    short: "Giving our canoe its own personality.",
    description: "The Aesthetics subteam develops the canoe's visual identity, competition theme, decorative elements and creative presentation.",
    leads: "Angelin Hou"
  },
  {
    id: "communications",
    name: "Communications",
    symbol: "📣",
    short: "Sharing our story beyond the workshop.",
    description: "The Communications subteam manages branding, photography, social media, website development, newsletters and outreach.",
    leads: "Argho Chowdhury"
  },
  {
    id: "business",
    name: "Business",
    symbol: "🤝",
    short: "Building partnerships that keep us afloat.",
    description: "The Business subteam supports sponsorship, fundraising, budgeting and relationships with external partners.",
    leads: "Xin-En Tan"
  },
  {
    id: "project-management",
    name: "Project Management",
    symbol: "📋",
    short: "Keeping the entire team moving forward.",
    description: "The Project Management subteam coordinates schedules, deadlines, resources and communication across the different subteams.",
    leads: "Amber Nguyen"
  }
];

function imagePath(filename) {
  return "assets/images/" + encodeURIComponent(filename);
}

function renderCaptains(elementId) {

  const container = document.getElementById(elementId);

  if (!container) return;

  container.innerHTML = captains.map(captain => `
    <article class="captain-profile">

      <img
        src="${imagePath(captain.image)}"
        alt="${captain.name}"
        loading="lazy"
        onerror="if(!this.dataset.retried){this.dataset.retried='yes';this.src=this.src+'.png';}"
      >

      <div class="captain-info">

        <h3>${captain.name}</h3>

        <p class="captain-role">${captain.role}</p>

        <p class="captain-program">${captain.program}</p>

      </div>

    </article>
  `).join("");
}

function renderSubteamCards(elementId) {

  const container = document.getElementById(elementId);

  if (!container) return;

  container.innerHTML = subteams.map(team => `
    <a class="subteam-card" href="team.html#${team.id}">

      <span class="subteam-symbol">${team.symbol}</span>

      <h3>${team.name}</h3>

      <p>${team.short}</p>

      <span class="subteam-more">Learn More →</span>

    </a>
  `).join("");
}

function renderSubteamDetails(elementId) {

  const container = document.getElementById(elementId);

  if (!container) return;

  container.innerHTML = subteams.map(team => `
    <article class="subteam-detail" id="${team.id}">

      <h3>${team.symbol} ${team.name}</h3>

      <p>${team.description}</p>

      <p><strong>Captains:</strong> ${team.leads}</p>

      <a class="canoe-button outline" href="join.html">
        Join This Subteam →
      </a>

    </article>
  `).join("");
}

renderCaptains("home-captains");
renderCaptains("team-captains");

renderSubteamCards("home-subteams");
renderSubteamCards("team-subteams");

renderSubteamDetails("subteam-details");
