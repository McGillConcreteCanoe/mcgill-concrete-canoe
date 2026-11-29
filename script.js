
const IMG = "assets/images/";

function imagePath(filename) {
    return IMG + encodeURIComponent(filename);
}

const photos = {
    logo: "mcgill_concrete_canoe_logo.jpg",
    group: "meet the captains.png",
    race: "last year comp race.png",
    launch: "captains launching boat",
    boat: "captains standin around boat",
    sunset: "sunset.png",
    paddling: "paddlingday.png",
    stairs: "captains group photo on stairs.png",
    waves: "hero-waves.png.png",
    design: "design-icon.png.png",
    build: "build-icon.png.png",
    test: "test-icon.png.png"
};

/* CAPTAIN INFORMATION */

const captains = [
    {
        name: "Thomas Hoffman",
        role: "Team Captain",
        program: "U4 · Mechanical Engineering",
        photo: "Thomas Hoffman Team Captain",
        division: "Leadership"
    },
    {
        name: "Alina Armbruster",
        role: "Team Captain",
        program: "U4 · Civil Engineering",
        photo: "Alina Armbruster Team Captain",
        division: "Leadership"
    },
    {
        name: "Henry Thompson",
        role: "HDSA Captain",
        program: "U1 · Civil Engineering",
        photo: "Henry Thompson HDSA Captain",
        division: "HDSA"
    },
    {
        name: "Nathan Molho",
        role: "HDSA Captain",
        program: "U1 · Materials Engineering",
        photo: "Nathan Molho HDSA Captain",
        division: "HDSA"
    },
    {
        name: "Kate Feghali",
        role: "Mixing Captain",
        program: "U1 · Chemical Engineering",
        photo: "Kate Feghali Mixing Captain",
        division: "Mixing"
    },
    {
        name: "Olivia Zaccagnini",
        role: "Mixing Captain",
        program: "U4 · Civil Engineering",
        photo: "Olivia Zaccagnini Mixing co captain",
        division: "Mixing"
    },
    {
        name: "McKenzie Sprinkhuysen",
        role: "Construction Captain",
        program: "U2 · Civil Engineering",
        photo: "McKenzie Sprinkhuysen Construction Captain",
        division: "Construction"
    },
    {
        name: "Anna Murr",
        role: "Construction Captain",
        program: "U2 · Chemical Engineering",
        photo: "Anna Murr Construction Captain",
        division: "Construction"
    },
    {
        name: "Lucas Korzeniowski",
        role: "Paddling Captain",
        program: "U1 · Materials Engineering",
        photo: "Lucas Korzeniowski Paddling Captain",
        division: "Paddling"
    },
    {
        name: "Jade Volluet",
        role: "Paddling Captain",
        program: "U2 · Materials Engineering",
        photo: "Jade Volluet Paddling Captain",
        division: "Paddling"
    },
    {
        name: "Xin-En Tan",
        role: "Business Captain",
        program: "U1 · Chemical Engineering",
        photo: "Xin-En Tan Business Captain",
        division: "Operations"
    },
    {
        name: "Amber Nguyen",
        role: "Project Management Captain",
        program: "U2 · Chemical Engineering",
        photo: "Amber Nguyen Project management captain",
        division: "Operations"
    },
    {
        name: "Argho Chowdhury",
        role: "Communications Captain",
        program: "U1 · Chemical Engineering",
        photo: "Argho Chowdhury Communications Captain",
        division: "Operations"
    },
    {
        name: "Angelin Hou",
        role: "Aesthetics Captain",
        program: "U3 · Architecture",
        photo: "Angelin Hou Aesthetic Captain",
        division: "Operations"
    }
];

/* NAVIGATION */

const navigation = [
    ["home", "Home", "index.html"],
    ["about", "About Us", "about.html"],
    ["team", "Our Team", "team.html"],
    ["canoe", "The Canoe", "canoe.html"],
    ["competition", "Competition & Portfolio", "competition.html"],
    ["sponsors", "Sponsors", "sponsors.html"],
    ["contact", "Contact Us", "contact.html"],
    ["join", "Join Us", "join.html"]
];

const currentPage = document.body.dataset.page || "home";

function renderHeader() {
    document.getElementById("site-header").innerHTML = `
        <div class="site-header">
            <nav class="nav-container">

                <a href="index.html" class="logo">
                    <img src="${imagePath(photos.logo)}"
                         alt="McGill Concrete Canoe">
                </a>

                <button class="menu-toggle"
                        aria-label="Open navigation"
                        aria-expanded="false"
                        aria-controls="nav-links">
                    ☰
                </button>

                <ul class="nav-links" id="nav-links">
                    ${navigation.map(([page, label, link]) => `
                        <li>
                            <a href="${link}"
                               class="${page === currentPage ? "active" : ""}
                                      ${page === "join" ? "nav-join" : ""}">
                                ${label}
                            </a>
                        </li>
                    `).join("")}
                </ul>

            </nav>
        </div>
    `;

    const toggle = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".nav-links");

    toggle.addEventListener("click", () => {
        const open = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open);
        toggle.textContent = open ? "✕" : "☰";
    });
}

/* FOOTER */

function renderFooter() {
    document.getElementById("site-footer").innerHTML = `
        <div class="site-footer">
            <div class="container">

                <div class="footer-grid">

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
                    </div>

                    <div>
                        <h3>Get Involved</h3>
                        <a href="join.html">Join Our Team</a>
                        <a href="sponsors.html">Become a Sponsor</a>
                        <a href="contact.html">Contact Us</a>
                    </div>

                </div>

                <div class="footer-bottom">
                    © ${new Date().getFullYear()}
                    McGill Concrete Canoe.
                    All rights reserved.
                </div>

            </div>
        </div>
    `;
}

/* REUSABLE CAPTAIN CARDS */

function captainCard(person) {
    return `
        <article class="captain-card">

            <img class="captain-photo"
                 src="${imagePath(person.photo)}"
                 alt="${person.name}"
                 loading="lazy">

            <div class="captain-info">
                <h3>${person.name}</h3>
                <div class="captain-role">
                    ${person.role}
                </div>
                <div class="captain-program">
                    ${person.program}
                </div>
            </div>

        </article>
    `;
}

function leadershipCards() {
    return captains
        .filter(person => person.division === "Leadership")
        .map(captainCard)
        .join("");
}

function divisionCards(division) {
    return captains
        .filter(person => person.division === division)
        .map(captainCard)
        .join("");
}

/* REUSABLE PAGE SECTIONS */

function pageBanner(title, subtitle) {
    return `
        <section class="page-banner">
            <h1>${title}</h1>
            <p>${subtitle}</p>
        </section>
    `;
}

function processSection() {
    return `
        <section class="section process-section">
            <div class="container center">

                <h2 class="underlined">Our Process</h2>

                <div class="process-grid">

                    <article class="process-card">
                        <img class="process-icon"
                             src="${imagePath(photos.design)}"
                             alt="Design illustration">
                        <h3>Design</h3>
                        <p>
                            Developing an efficient, lightweight
                            and durable concrete canoe through
                            engineering and innovation.
                        </p>
                    </article>

                    <article class="process-card">
                        <img class="process-icon"
                             src="${imagePath(photos.build)}"
                             alt="Construction illustration">
                        <h3>Build</h3>
                        <p>
                            Developing concrete mixes, constructing
                            the mould, casting and finishing
                            our competition canoe.
                        </p>
                    </article>

                    <article class="process-card">
                        <img class="process-icon"
                             src="${imagePath(photos.test)}"
                             alt="Testing illustration">
                        <h3>Test</h3>
                        <p>
                            Evaluating strength, buoyancy,
                            durability and paddling performance.
                        </p>
                    </article>

                </div>
            </div>
        </section>
    `;
}

function gallery() {
    const galleryPhotos = [
        [photos.sunset, "Canoeing at sunset"],
        [photos.launch, "Team launching the canoe"],
        [photos.paddling, "Paddling practice"],
        [photos.boat, "Team preparing the canoe"]
    ];

    return `
        <div class="photo-gallery">
            ${galleryPhotos.map(([file, description]) => `
                <div class="polaroid">
                    <img src="${imagePath(file)}"
                         alt="${description}"
                         loading="lazy">
                </div>
            `).join("")}
        </div>
    `;
}

function getInvolved() {
    return `
        <section class="cta-section">
            <div class="container">

                <h2>Get Involved!</h2>

                <p>
                    Interested in engineering, design,
                    creativity or hands-on building?
                    Come be part of our team.
                </p>

                <a class="btn btn-primary" href="join.html">
                    Join Our Team →
                </a>

            </div>
        </section>
    `;
}

/* HOMEPAGE */

function homePage() {
    return `

        <section class="hero">

            <div class="container hero-grid">

                <div class="hero-text">

                    <div class="eyebrow">
                        McGill University · Engineering Design Team
                    </div>

                    <h1>McGill<br>Concrete Canoe</h1>

                    <div class="hero-tagline">
                        Designing. Building. Racing.
                    </div>

                    <p>
                        We are a student design team at McGill
                        University designing, building and racing
                        canoes made of concrete.
                    </p>

                    <div class="button-group">
                        <a href="team.html" class="btn btn-primary">
                            Meet the Team →
                        </a>

                        <a href="canoe.html" class="btn btn-outline">
                            Explore Our Canoe
                        </a>
                    </div>

                </div>

                <img class="hero-photo"
                     src="${imagePath(photos.race)}"
                     alt="Concrete canoe competition">

            </div>

            <img class="hero-waves"
                 src="${imagePath(photos.waves)}"
                 alt="">

        </section>

        <section class="section">

            <div class="container split-grid">

                <img class="about-photo"
                     src="${imagePath(photos.group)}"
                     alt="McGill Concrete Canoe captains">

                <div>

                    <h2 class="underlined">About Us</h2>

                    <p>
                        McGill Concrete Canoe is a multidisciplinary
                        student design team that takes on the challenge
                        of designing, building and racing a canoe
                        made of concrete.
                    </p>

                    <p>
                        Through creativity, teamwork and hands-on
                        engineering, we challenge conventional
                        ideas about what concrete can do.
                    </p>

                    <a href="about.html" class="btn btn-outline">
                        Learn More →
                    </a>

                </div>

            </div>

        </section>

        ${processSection()}

        <section class="competition-section">

            <div class="container center">

                <h2 class="underlined">The Competition</h2>

                <p>
                    University teams come together to showcase
                    their engineering, creativity and paddling
                    skills at the Canadian National Concrete
                    Canoe Competition.
                </p>

                ${gallery()}

                <a href="competition.html" class="btn btn-outline">
                    Explore Our Portfolio →
                </a>

            </div>

        </section>

        <section class="section">

            <div class="container center">

                <h2 class="underlined">Meet Our Captains</h2>

                <p>
                    The people behind the design, construction
                    and success of our canoe.
                </p>

                <h3>Team Leadership</h3>

                <div class="leadership-grid">
                    ${leadershipCards()}
                </div>

                <div class="captain-grid">
                    ${captains
                        .filter(p => p.division !== "Leadership")
                        .map(captainCard)
                        .join("")}
                </div>

                <div class="button-group"
                     style="justify-content:center">
                    <a href="team.html" class="btn btn-primary">
                        Meet Our Team →
                    </a>
                </div>

            </div>

        </section>

        ${getInvolved()}
    `;
}

/* ABOUT US PAGE */

function aboutPage() {
    return `

        ${pageBanner(
            "About Us",
            "Challenging what concrete can do, one canoe at a time."
        )}

        <section class="section">

            <div class="container split-grid">

                <img class="about-photo"
                     src="${imagePath(photos.group)}"
                     alt="McGill Concrete Canoe team">

                <div>
                    <h2 class="underlined">Who We Are</h2>

                    <p>
                        McGill Concrete Canoe brings together
                        students from different disciplines to
                        design, construct and race a concrete canoe.
                    </p>

                    <p>
                        Our team combines materials science,
                        structural engineering, construction,
                        architecture, project management,
                        communications and athletics.
                    </p>

                    <p>
                        We turn classroom knowledge into practical
                        experience through collaboration,
                        experimentation and problem-solving.
                    </p>
                </div>

            </div>

        </section>

        ${processSection()}

        <section class="section">

            <div class="container center">

                <h2 class="underlined">What Drives Us</h2>

                <div class="content-grid">

                    <article class="content-card">
                        <h3>Innovation</h3>
                        <p>
                            Exploring creative engineering
                            solutions and challenging the
                            limitations of conventional materials.
                        </p>
                    </article>

                    <article class="content-card">
                        <h3>Collaboration</h3>
                        <p>
                            Bringing together students with
                            different skills, backgrounds
                            and perspectives.
                        </p>
                    </article>

                    <article class="content-card">
                        <h3>Hands-on Learning</h3>
                        <p>
                            Applying engineering principles
                            beyond the classroom through
                            real design and construction.
                        </p>
                    </article>

                </div>

            </div>

        </section>

        ${getInvolved()}
    `;
}

/* OUR TEAM PAGE */

function teamPage() {
    return `

        ${pageBanner(
            "Meet Our Team",
            "Different disciplines. One canoe. One team."
        )}

        <section class="section">

            <div class="container">

                <img class="team-banner-photo"
                     src="${imagePath(photos.group)}"
                     alt="McGill Concrete Canoe captains">

                <h2 class="center" style="margin-top:60px">
                    Team Leadership
                </h2>

                <div class="leadership-grid">
                    ${leadershipCards()}
                </div>

                <h2 class="center">Our Captains</h2>

                ${[
                    ["HDSA", "HDSA"],
                    ["Mixing", "Mixing"],
                    ["Construction", "Construction"],
                    ["Paddling", "Paddling"],
                    ["Operations", "Operations & Creative"]
                ].map(([division, title]) => `
                    <h3 class="division-title">${title}</h3>

                    <div class="division-grid">
                        ${divisionCards(division)}
                    </div>
                `).join("")}

            </div>

        </section>

        ${getInvolved()}
    `;
}

/* THE CANOE PAGE */

function canoePage() {
    return `

        ${pageBanner(
            "The Canoe",
            "Engineering the unexpected."
        )}

        <section class="section">

            <div class="container split-grid">

                <img class="about-photo"
                     src="${imagePath(photos.boat)}"
                     alt="Concrete canoe">

                <div>

                    <h2 class="underlined">
                        Yes, Concrete Can Float.
                    </h2>

                    <p>
                        A concrete canoe floats because its
                        hull displaces enough water to support
                        its total weight.
                    </p>

                    <p>
                        Designing a successful canoe requires
                        balancing material density, structural
                        strength, hull geometry, stability
                        and hydrodynamic performance.
                    </p>

                </div>

            </div>

        </section>

        ${processSection()}

        <section class="section">

            <div class="container center">

                <h2 class="underlined">Engineering Challenges</h2>

                <div class="content-grid">

                    <article class="content-card">
                        <h3>Concrete Mix</h3>
                        <p>
                            Balancing density, strength,
                            workability and durability.
                        </p>
                    </article>

                    <article class="content-card">
                        <h3>Hull Design</h3>
                        <p>
                            Optimizing geometry for stability,
                            buoyancy and paddling efficiency.
                        </p>
                    </article>

                    <article class="content-card">
                        <h3>Construction</h3>
                        <p>
                            Turning the design into a
                            functional competition canoe.
                        </p>
                    </article>

                </div>

            </div>

        </section>

        ${getInvolved()}
    `;
}

/* COMPETITION AND PORTFOLIO */

function competitionPage() {
    return `

        ${pageBanner(
            "Competition & Portfolio",
            "From the workshop to the water."
        )}

        <section class="section">

            <div class="container split-grid">

                <img class="about-photo"
                     src="${imagePath(photos.race)}"
                     alt="Concrete canoe race">

                <div>

                    <h2 class="underlined">
                        The Competition
                    </h2>

                    <p>
                        The Canadian National Concrete Canoe
                        Competition brings university teams
                        together to demonstrate their engineering
                        designs and racing abilities.
                    </p>

                    <p>
                        Teams showcase their technical work,
                        construction methods, presentation
                        skills and canoe performance.
                    </p>

                </div>

            </div>

        </section>

        <section class="competition-section">

            <div class="container center">

                <h2>Our Moments on the Water</h2>

                ${gallery()}

            </div>

        </section>

        <section class="section">

            <div class="container center">

                <h2 class="underlined">Our Portfolio</h2>

                <p>
                    Explore the teamwork, preparation and
                    engineering behind our concrete canoe.
                </p>

                <div class="photo-gallery">

                    ${[
                        photos.race,
                        photos.boat,
                        photos.paddling,
                        photos.launch
                    ].map(file => `
                        <div class="polaroid">
                            <img src="${imagePath(file)}"
                                 alt="Concrete Canoe portfolio">
                        </div>
                    `).join("")}

                </div>

            </div>

        </section>

        ${getInvolved()}
    `;
}

/* SPONSORS PAGE */

function sponsorsPage() {
    return `

        ${pageBanner(
            "Our Sponsors",
            "Supporting the next generation of engineers."
        )}

        <section class="section">

            <div class="container center">

                <h2 class="underlined">
                    Make Our Canoe Possible
                </h2>

                <p>
                    Sponsorship helps our student team
                    access materials, equipment, transportation
                    and competition opportunities.
                </p>

                <div class="content-grid">

                    <article class="content-card">
                        <h3>Support Innovation</h3>
                        <p>
                            Help students develop practical
                            engineering experience.
                        </p>
                    </article>

                    <article class="content-card">
                        <h3>Build Connections</h3>
                        <p>
                            Connect with motivated students
                            from multiple disciplines.
                        </p>
                    </article>

                    <article class="content-card">
                        <h3>Make an Impact</h3>
                        <p>
                            Contribute to the development
                            of our competition canoe.
                        </p>
                    </article>

                </div>

            </div>

        </section>

        <section class="cta-section">

            <div class="container">

                <h2>Become a Sponsor</h2>

                <p>
                    Interested in partnering with
                    McGill Concrete Canoe?
                </p>

                <a href="contact.html" class="btn btn-primary">
                    Contact Our Team →
                </a>

            </div>

        </section>
    `;
}

/* CONTACT PAGE */

function contactPage() {
    return `

        ${pageBanner(
            "Contact Us",
            "We would love to hear from you."
        )}

        <section class="section">

            <div class="container split-grid">

                <img class="about-photo"
                     src="${imagePath(photos.group)}"
                     alt="Our team">

                <div>

                    <h2 class="underlined">Say Hello!</h2>

                    <p>
                        McGill Concrete Canoe<br>
                        McGill University<br>
                        Montréal, Québec, Canada
                    </p>

                    <p>
                        For recruitment, sponsorship and general
                        inquiries, our contact details will be
                        available here once confirmed.
                    </p>

                    <div class="button-group">

                        <a href="join.html" class="btn btn-primary">
                            Recruitment
                        </a>

                        <a href="sponsors.html" class="btn btn-outline">
                            Sponsorship
                        </a>

                    </div>

                </div>

            </div>

        </section>
    `;
}

/* JOIN US PAGE */

function joinPage() {

    const divisions = [
        [
            "HDSA",
            "Work on the engineering design and analysis of our canoe."
        ],
        [
            "Mixing",
            "Develop and test concrete mixtures."
        ],
        [
            "Construction",
            "Help build, cast and finish the canoe."
        ],
        [
            "Paddling",
            "Train on the water and prepare for competition."
        ],
        [
            "Aesthetics",
            "Bring the canoe's visual identity to life."
        ],
        [
            "Communications",
            "Work on branding, photography, social media and outreach."
        ],
        [
            "Business",
            "Support sponsorship and financial planning."
        ],
        [
            "Project Management",
            "Coordinate schedules, resources and team activities."
        ]
    ];

    return `

        ${pageBanner(
            "Join Our Team",
            "Build something extraordinary."
        )}

        <section class="section">

            <div class="container center">

                <h2 class="underlined">
                    Find Your Place
                </h2>

                <p>
                    Whether you are interested in engineering,
                    construction, design, business or paddling,
                    there are many ways to contribute.
                </p>

                <div class="content-grid">

                    ${divisions.map(([title, description]) => `
                        <article class="content-card">
                            <h3>${title}</h3>
                            <p>${description}</p>
                        </article>
                    `).join("")}

                </div>

            </div>

        </section>

        <section class="cta-section">

            <div class="container">

                <h2>Ready to Get Involved?</h2>

                <p>
                    Recruitment information and application
                    details will be posted here once available.
                </p>

                <a href="team.html" class="btn btn-primary">
                    Meet the Captains →
                </a>

            </div>

        </section>
    `;
}

/* LOAD THE CORRECT PAGE */

const pages = {
    home: homePage,
    about: aboutPage,
    team: teamPage,
    canoe: canoePage,
    competition: competitionPage,
    sponsors: sponsorsPage,
    contact: contactPage,
    join: joinPage
};

renderHeader();

document.getElementById("page-content").innerHTML =
    (pages[currentPage] || homePage)();

renderFooter();
