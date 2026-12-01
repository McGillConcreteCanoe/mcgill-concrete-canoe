const IMAGE_PATH = "assets/images/";

const EMAIL = "concrete.canoe@mcgilleus.ca";

const INSTAGRAM =
    "https://www.instagram.com/mcgillconcretecanoe/";

const MAP_QUERY =
    "McConnell Engineering Building, McGill University, Montreal, Quebec, Canada";

const currentPage =
    location.pathname.split("/").pop() || "index.html";

function asset(filename) {
    return IMAGE_PATH + encodeURIComponent(filename);
}

function photo(filename, alt, className = "") {
    return `<img
        src="${asset(filename)}"
        alt="${alt}"
        class="${className}"
        loading="lazy"
    >`;
}

function button(text, href, outline = false) {
    return `<a class="btn ${outline ? "btn-outline" : ""}"
        href="${href}">${text}</a>`;
}

function doodle() {
    return `
        <span class="doodle" aria-hidden="true">
            <svg viewBox="0 0 48 48"
                width="42" height="42"
                fill="none"
                stroke="currentColor"
                stroke-width="4"
                stroke-linecap="round">
                <path d="M8 28 L20 8"/>
                <path d="M17 34 L38 17"/>
                <path d="M23 41 L44 35"/>
            </svg>
        </span>
    `;
}

/* NAVIGATION */

const navigation = [
    ["Home", "index.html"],
    ["About Us", "about.html"],
    ["Our Team", "team.html"],
    ["The Canoe", "canoe.html"],
    ["Competition & Portfolio", "competition.html"],
    ["Sponsors", "sponsors.html"],
    ["Newsletter", "newsletter.html"],
    ["Contact Us", "contact.html"],
    ["Join Us ♡", "join.html"]
];

function header() {
    return `
        <header class="site-header">
            <div class="nav-container">
                <a class="brand" href="index.html">
                    ${photo(
                        "mcgill_concrete_canoe_logo.jpg",
                        "McGill Concrete Canoe logo"
                    )}
                    <span>McGill Concrete Canoe</span>
                </a>

                <button class="menu-toggle"
                    aria-label="Open navigation"
                    aria-expanded="false"
                    aria-controls="navigation">
                    ☰
                </button>

                <ul class="nav-links" id="navigation">
                    ${navigation.map(([name, href]) => `
                        <li>
                            <a href="${href}"
                                class="
                                ${currentPage === href ? "active" : ""}
                                ${href === "join.html" ? "join-link" : ""}
                                ">
                                ${name}
                            </a>
                        </li>
                    `).join("")}
                </ul>
            </div>
        </header>
    `;
}

/* FOOTER */

function footer() {
    return `
        <section class="footer-contact">

            <div class="container footer-contact-content">

                <div>
                    <h2>Get in Touch ${doodle()}</h2>

                    <p>
                        Questions about our team,
                        sponsorship or joining us?
                    </p>

                    ${button(
                        "Contact Us →",
                        "contact.html#message"
                    )}
                </div>

                <div class="footer-contact-details">

                    <a href="contact.html#message">
                        ${EMAIL}
                    </a>

                    <a href="${INSTAGRAM}"
                        target="_blank"
                        rel="noopener noreferrer">
                        @mcgillconcretecanoe
                    </a>

                    <a href="contact.html">
                        McConnell Engineering Building,
                        McGill University
                    </a>

                </div>

            </div>

        </section>

        <footer class="site-footer">

            <div class="container">

                <div class="footer-grid">

                    <div>
                        <h3>McGill Concrete Canoe</h3>

                        <p>Designing. Building. Racing.</p>

                        <p>
                            Student Engineering Design Team<br>
                            McGill University<br>
                            Montréal, Québec, Canada
                        </p>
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

                        <a href="sponsors.html#become-a-sponsor">
                            Become a Sponsor
                        </a>

                        <a href="newsletter.html">Newsletter</a>
                        <a href="contact.html">Contact Us</a>
                    </div>

                    <div>
                        <h3>Stay Connected</h3>

                        <a href="contact.html#message">
                            ${EMAIL}
                        </a>

                        <a href="${INSTAGRAM}"
                            target="_blank"
                            rel="noopener noreferrer">
                            Instagram: @mcgillconcretecanoe
                        </a>
                    </div>

                </div>

                <div class="copyright">
                    © ${new Date().getFullYear()}
                    McGill Concrete Canoe.
                    All rights reserved.
                </div>

            </div>

            <div class="footer-landscape" aria-hidden="true">
                ${photo(
                    "mcgill-campus.png.png",
                    "",
                    "campus-art"
                )}
            </div>

        </footer>
    `;
}

/* CAPTAIN INFORMATION */

const captains = [
    {
        name: "Thomas Hoffman",
        role: "Team Co-Captain",
        program: "U4 · Mechanical Engineering",
        image: "Thomas Hoffman Team Captain.png"
    },
    {
        name: "Alina Armbruster",
        role: "Team Co-Captain",
        program: "U4 · Civil Engineering",
        image: "Alina Armbruster Team Captain.png"
    },
    {
        name: "Henry Thompson",
        role: "HDSA Captain",
        program: "U1 · Civil Engineering",
        image: "Henry Thompson HDSA Captain.png"
    },
    {
        name: "Nathan Molho",
        role: "HDSA Captain",
        program: "U1 · Materials Engineering",
        image: "Nathan Molho HDSA Captain.png"
    },
    {
        name: "Kate Feghali",
        role: "Mixing Captain",
        program: "U1 · Chemical Engineering",
        image: "Kate Feghali Mixing Captain.png"
    },
    {
        name: "Olivia Zaccagnini",
        role: "Mixing Co-Captain",
        program: "U4 · Civil Engineering",
        image: "Olivia Zaccagnini Mixing co captain.png"
    },
    {
        name: "McKenzie Sprinkhuysen",
        role: "Construction Captain",
        program: "U2 · Civil Engineering",
        image: "McKenzie Sprinkhuysen Construction Captain.png"
    },
    {
        name: "Anna Murr",
        role: "Construction Captain",
        program: "U2 · Chemical Engineering",
        image: "Anna Murr Construction Captain.png"
    },
    {
        name: "Lucas Korzeniowski",
        role: "Paddling Captain",
        program: "U1 · Materials Engineering",
        image: "Lucas Korzeniowski Paddling Captain.png"
    },
    {
        name: "Jade Volluet",
        role: "Paddling Captain",
        program: "U2 · Materials Engineering",
        image: "Jade Volluet Paddling Captain.png"
    },
    {
        name: "Xin-En Tan",
        role: "Business Captain",
        program: "U1 · Chemical Engineering",
        image: "Xin-En Tan Business Captain.png"
    },
    {
        name: "Amber Nguyen",
        role: "Project Management Captain",
        program: "U2 · Chemical Engineering",
        image: "amber-nguyen.png"
    },
    {
        name: "Argho Chowdhury",
        role: "Communications Captain",
        program: "U1 · Chemical Engineering",
        image: "Argho Chowdhury Communications Captain.png"
    },
    {
        name: "Angelin Hou",
        role: "Aesthetics Captain",
        program: "U3 · Architecture",
        image: "Angelin Hou Aesthetic Captain.png"
    }
];

function captainCard(person) {
    return `
        <article class="captain-card">
            ${photo(person.image, person.name)}

            <div class="captain-info">
                <h3>${person.name}</h3>

                <p class="captain-role">
                    ${person.role}
                </p>

                ${person.program ? `
                    <p class="captain-program">
                        ${person.program}
                    </p>
                ` : ""}
            </div>
        </article>
    `;
}

function captainSection(home = false) {
    return `
        <section class="section" id="captains">
            <div class="container">

                <div class="section-heading center">

                    <p class="eyebrow">
                        The People Behind the Canoe
                    </p>

                    <h2 class="underline">
                        Meet the Captains
                    </h2>

                    <p>
                        Meet the students bringing our
                        concrete canoe to life.
                    </p>

                </div>

                <div class="lead-grid">
                    ${captains.slice(0, 2)
                        .map(captainCard).join("")}
                </div>

                <div class="captain-grid">
                    ${captains.slice(2)
                        .map(captainCard).join("")}
                </div>

                ${home ? `
                    <div class="center" style="margin-top:35px">
                        ${button("Meet Our Team →", "team.html")}
                    </div>
                ` : ""}

            </div>
        </section>
    `;
}

/* SUBTEAMS */

const subteams = [
    {
        id: "hdsa",
        name: "HDSA",
        icon: "📐",
        short: "Engineering the shape and structure of our canoe.",
        description: "The HDSA subteam works on hull geometry, structural analysis, stability and engineering design to develop an efficient, lightweight and durable canoe.",
        captains: "Henry Thompson and Nathan Molho",
        image: "HDSA Captains.png"
    },
    {
        id: "mixing",
        name: "Mixing",
        icon: "concrete",
        short: "Developing concrete that is lightweight and strong.",
        description: "The Mixing subteam develops and tests concrete formulations, investigating material properties, density, strength and durability to create a suitable competition mix.",
        captains: "Kate Feghali and Olivia Zaccagnini",
        image: "Mixing Captains.png"
    },
    {
        id: "construction",
        name: "Construction",
        icon: "🛠️",
        short: "Turning engineering designs into a real canoe.",
        description: "The Construction subteam brings the canoe to life through mould preparation, casting, reinforcement, finishing and hands-on manufacturing.",
        captains: "McKenzie Sprinkhuysen and Anna Murr",
        image: "Construction Captains.png"
    },
    {
        id: "paddling",
        name: "Paddling",
        icon: "🛶",
        short: "Taking our engineering from land to water.",
        description: "The Paddling subteam trains on the water, develops paddling techniques and prepares the team for competition races.",
        captains: "Lucas Korzeniowski and Jade Volluet",
        image: "Paddling Captains.png"
    },
    {
        id: "aesthetics",
        name: "Aesthetics",
        icon: "🎨",
        short: "Giving our canoe its own personality.",
        description: "The Aesthetics subteam develops the canoe's visual identity, artistic theme, decorative details and overall presentation.",
        captains: "Angelin Hou",
        image: "Angelin Hou Aesthetic Captain.png"
    },
    {
        id: "communications",
        name: "Communications",
        icon: "📣",
        short: "Sharing our story beyond the workshop.",
        description: "The Communications subteam manages branding, photography, social media, newsletters, outreach and the team's public presence.",
        captains: "Argho Chowdhury",
        image: "Argho Chowdhury Communications Captain.png"
    },
    {
        id: "business",
        name: "Business",
        icon: "🤝",
        short: "Building partnerships that keep us afloat.",
        description: "The Business subteam supports sponsorship, financial planning, fundraising and relationships with industry partners.",
        captains: "Xin-En Tan",
        image: "Xin-En Tan Business Captain.png"
    },
    {
        id: "project-management",
        name: "Project Management",
        icon: "📋",
        short: "Keeping the entire team moving forward.",
        description: "The Project Management subteam coordinates schedules, resources, milestones and communication between the different subteams.",
        captains: "Amber Nguyen",
        image: "amber-nguyen.png"
    }
];

function subteamIcon(team) {
    if (team.icon === "concrete") {
        return photo(
            "build-clean.png",
            "Concrete mixing bucket and trowel"
        );
    }

    return team.icon;
}

function subteamCards() {
    return `
        <section class="section" id="subteams">

            <div class="container">

                <div class="section-heading center">
                    <h2 class="underline">
                        Find Your Place
                    </h2>

                    <p>
                        Eight subteams. Different talents.
                        One concrete canoe.
                    </p>
                </div>

                <div class="subteam-grid">

                    ${subteams.map(team => `
                        <article class="subteam-card">

                            <div class="subteam-icon">
                                ${subteamIcon(team)}
                            </div>

                            <h3>${team.name}</h3>
                            <p>${team.short}</p>

                            <a href="team.html#${team.id}">
                                Learn More →
                            </a>

                        </article>
                    `).join("")}

                </div>

            </div>

        </section>
    `;
}

function subteamDetails() {
    return `
        <section class="section">

            <div class="container">

                <div class="section-heading center">

                    <h2 class="underline">
                        Our Subteams
                    </h2>

                    <p>
                        Discover what each subteam
                        brings to the canoe.
                    </p>

                </div>

                ${subteams.map(team => `
                    <article class="subteam-detail"
                        id="${team.id}">

                        <div>

                            <div class="subteam-icon"
                                style="margin:0 0 15px">
                                ${subteamIcon(team)}
                            </div>

                            <h3>${team.name}</h3>

                            <p>${team.description}</p>

                            <p>
                                <strong>Captains:</strong>
                                ${team.captains}
                            </p>

                        </div>

                        ${photo(
                            team.image,
                            team.name + " captains"
                        )}

                    </article>
                `).join("")}

            </div>

        </section>
    `;
}

/* REUSABLE SECTIONS */

function pageHero(title, subtitle, eyebrow = "") {
    return `
        <section class="page-hero">
            ${eyebrow ? `
                <p class="eyebrow">${eyebrow}</p>
            ` : ""}

            <h1>${title}</h1>
            <p>${subtitle}</p>
        </section>
    `;
}

function cta(title, description, label, href) {
    return `
        <section class="cta-section">
            <h2>${title}</h2>
            <p>${description}</p>
            ${button(label, href)}
        </section>
    `;
}

function aboutSection() {
    return `
        <section class="section">

            <div class="container about-layout">

                ${photo(
                    "captains-wide.png",
                    "McGill Concrete Canoe captains",
                    "organic-photo"
                )}

                <div>

                    <h2 class="underline">
                        About Us ${doodle()}
                    </h2>

                    <p>
                        McGill Concrete Canoe is a multidisciplinary
                        student design team that takes on the challenge
                        of designing, building and racing a canoe
                        made entirely of concrete.
                    </p>

                    <p>
                        Through creativity, teamwork and hands-on
                        engineering, we challenge conventional ideas
                        about what concrete can do.
                    </p>

                    ${button(
                        "Learn More →",
                        "about.html",
                        true
                    )}

                </div>

            </div>

        </section>
    `;
}

function processSection(home = true) {

    const steps = [
        {
            title: "Design",
            image: "design-icon.png.png",
            text: "Developing an efficient, lightweight and durable concrete canoe through engineering and innovation."
        },
        {
            title: "Build",
            image: "build-clean.png",
            text: "Developing concrete mixes, constructing the mould, casting and finishing our competition canoe."
        },
        {
            title: "Test",
            image: "test-icon.png.png",
            text: "Evaluating strength, buoyancy, durability and paddling performance."
        }
    ];

    return `
        <section class="section">

            <div class="container process-layout">

                <div>

                    <h2 class="underline">
                        ${home
                            ? "Our Process"
                            : "From Concept to Competition"}
                    </h2>

                    <div class="process-steps">

                        ${steps.map(step => `
                            <article class="process-step">

                                <div class="process-icon">
                                    ${photo(step.image, step.title)}
                                </div>

                                <h3>${step.title}</h3>
                                <p>${step.text}</p>

                            </article>
                        `).join("")}

                    </div>

                    ${home ? button(
                        "Explore Our Canoe →",
                        "canoe.html",
                        true
                    ) : ""}

                </div>

                ${photo(
                    "Copy of MEET THE CAPTAINS (4).png",
                    "McGill's decorated concrete canoe",
                    "process-photo"
                )}

            </div>

        </section>
    `;
}

function competitionSection() {
    return `
        <section class="section competition-section">

            <div class="container center">

                <h2 class="underline">
                    The Competition
                </h2>

                <p>
                    University teams come together to showcase
                    their engineering, creativity and paddling
                    skills at the Canadian National Concrete
                    Canoe Competition.
                </p>

                <div class="competition-gallery">

                    ${photo(
                        "sunset.png",
                        "Paddling at sunset"
                    )}

                    ${photo(
                        "paddlingday.png",
                        "Paddling practice"
                    )}

                    ${photo(
                        "26.png",
                        "Canoe team activities"
                    )}

                    ${photo(
                        "captains launching boat.png",
                        "Launching the canoe"
                    )}

                </div>

                ${button(
                    "Explore Our Portfolio →",
                    "competition.html",
                    true
                )}

            </div>

        </section>
    `;
}

/* HOMEPAGE */

function homePage() {
    return `
        <section class="hero">

            <img class="hero-photo"
                src="${asset("last year comp race.png")}"
                alt="McGill Concrete Canoe racing on the water">

            <div class="hero-content">

                <p class="eyebrow">
                    McGill University · Engineering Design Team
                </p>

                <h1>
                    McGill ${doodle()}<br>
                    Concrete Canoe
                </h1>

                <p class="hero-description">
                    Designing, building and racing
                    canoes made of concrete.
                </p>

                ${button(
                    "Meet the Team →",
                    "team.html"
                )}

            </div>

            ${photo(
                "hero-wave-overlay.png",
                "",
                "hero-waves"
            )}

        </section>

        ${aboutSection()}
        ${processSection()}
        ${subteamCards()}
        ${competitionSection()}
        ${captainSection(true)}

        ${cta(
            "Get Involved!",
            "Interested in engineering, design, creativity or hands-on building? Come be part of our team.",
            "Join Our Team →",
            "join.html"
        )}
    `;
}

/* ABOUT PAGE */

function aboutPage() {
    return `
        ${pageHero(
            "About Us",
            "Challenging what is possible, one canoe at a time."
        )}

        <section class="section">

            <div class="container split-layout">

                ${photo(
                    "captains-wide.png",
                    "McGill Concrete Canoe captains",
                    "organic-photo"
                )}

                <div>

                    <p class="eyebrow">
                        More Than a Canoe
                    </p>

                    <h2 class="underline">
                        Who We Are ${doodle()}
                    </h2>

                    <p>
                        McGill Concrete Canoe brings together students
                        from different disciplines to tackle a unique
                        engineering challenge: making concrete float.
                    </p>

                    <p>
                        From developing lightweight concrete mixtures
                        to designing the hull and racing on the water,
                        our members turn classroom knowledge into
                        hands-on experience.
                    </p>

                    <p>
                        Our team is built on collaboration,
                        curiosity, creativity and a willingness
                        to try something unconventional.
                    </p>

                </div>

            </div>

        </section>

        <section class="section"
            style="background:var(--blue)">

            <div class="container">

                <div class="section-heading center">
                    <h2 class="underline">
                        What Drives Us
                    </h2>
                </div>

                <div class="card-grid">

                    <article class="info-card">

                        <h3>Innovation</h3>

                        <p>
                            Exploring new ideas and pushing the
                            possibilities of concrete engineering.
                        </p>

                    </article>

                    <article class="info-card">

                        <h3>Collaboration</h3>

                        <p>
                            Bringing different disciplines and
                            perspectives together.
                        </p>

                    </article>

                    <article class="info-card">

                        <h3>Hands-On Learning</h3>

                        <p>
                            Turning engineering concepts into
                            something we can build, test and race.
                        </p>

                    </article>

                </div>

            </div>

        </section>

        <section class="section">

            <div class="container split-layout">

                <div>

                    <h2 class="underline">
                        Made at McGill
                    </h2>

                    <p>
                        We are proud to be part of McGill's
                        student engineering design community
                        in Montréal, Québec.
                    </p>

                    ${button(
                        "Meet Our Team →",
                        "team.html"
                    )}

                </div>

                ${photo(
                    "mcgill-campus.png.png",
                    "McGill University illustration",
                    "campus-art"
                )}

            </div>

        </section>

        ${cta(
            "Build Something Extraordinary",
            "Find your place on our team.",
            "Join Us →",
            "join.html"
        )}
    `;
}

/* TEAM PAGE */

function teamPage() {
    return `
        ${pageHero(
            "Our Team",
            "Different backgrounds. Shared ambitions. One concrete canoe.",
            "The People Behind the Canoe"
        )}

        <section class="section">

            <div class="container">

                ${photo(
                    "captains-wide.png",
                    "McGill Concrete Canoe leadership team",
                    "team-group"
                )}

            </div>

        </section>

        ${captainSection()}
        ${subteamDetails()}

        ${cta(
            "Find Your Place",
            "There are many ways to contribute to our team.",
            "Join Our Team →",
            "join.html"
        )}
    `;
}

/* CANOE PAGE */

function canoePage() {
    return `
        ${pageHero(
            "The Canoe",
            "Engineering something that challenges expectations."
        )}

        <section class="section">

            <div class="container split-layout">

                <div>

                    <h2 class="underline">
                        Can Concrete Float?
                    </h2>

                    <p>
                        A concrete canoe combines material science,
                        structural engineering and buoyancy.
                    </p>

                    <p>
                        By developing lightweight concrete mixtures
                        and designing a hull that displaces enough
                        water, our team creates a canoe capable
                        of floating and racing.
                    </p>

                </div>

                ${photo(
                    "Copy of MEET THE CAPTAINS (4).png",
                    "McGill concrete canoe",
                    "organic-photo"
                )}

            </div>

        </section>

        ${processSection(false)}

        ${cta(
            "See Our Work in Action",
            "Discover the competition and our team's portfolio.",
            "Explore Our Portfolio →",
            "competition.html"
        )}
    `;
}

/* COMPETITION PAGE */

function competitionPage() {
    return `
        ${pageHero(
            "Competition & Portfolio",
            "Engineering, creativity and teamwork on the water."
        )}

        <section class="section">

            <div class="container split-layout">

                <div>

                    <h2 class="underline">
                        The Canadian National Concrete
                        Canoe Competition
                    </h2>

                    <p>
                        The competition brings university teams
                        together to demonstrate their technical
                        knowledge, creativity, canoe designs
                        and paddling abilities.
                    </p>

                    <p>
                        It is an opportunity to showcase our work
                        and connect with other student engineers.
                    </p>

                </div>

                ${photo(
                    "last year comp race.png",
                    "Concrete canoe competition",
                    "organic-photo"
                )}

            </div>

        </section>

        ${competitionSection()}

        <section class="section">

            <div class="container center">

                <h2 class="underline">
                    Our Past Canoes
                </h2>

                <p>
                    More photos and details from previous
                    competition seasons will be added here.
                </p>

            </div>

        </section>
    `;
}

/* SPONSORS PAGE */

function sponsorsPage() {
    return `
        ${pageHero(
            "Our Sponsors",
            "Supporting the next generation of engineers, innovators and problem solvers."
        )}

        <section class="section">

            <div class="container split-layout">

                <div>

                    <h2 class="underline">
                        Make an Impact
                    </h2>

                    <p>
                        McGill Concrete Canoe relies on the
                        generosity and support of industry
                        partners to bring our engineering
                        projects to life.
                    </p>

                    <p>
                        Your support helps provide materials,
                        equipment, resources and opportunities
                        for students to gain hands-on experience.
                    </p>

                    ${button(
                        "Become a Sponsor →",
                        "#become-a-sponsor"
                    )}

                </div>

                ${photo(
                    "captains-wide.png",
                    "McGill Concrete Canoe team",
                    "organic-photo"
                )}

            </div>

        </section>

        <section class="section"
            id="become-a-sponsor"
            style="background:var(--blue)">

            <div class="container">

                <div class="section-heading center">

                    <h2 class="underline">
                        Why Sponsor Us?
                    </h2>

                    <p>
                        Help students transform engineering
                        knowledge into real-world experience.
                    </p>

                </div>

                <div class="card-grid">

                    <article class="info-card">

                        <h3>Support Innovation</h3>

                        <p>
                            Help fund concrete research,
                            material testing, canoe design
                            and manufacturing.
                        </p>

                    </article>

                    <article class="info-card">

                        <h3>Invest in Students</h3>

                        <p>
                            Support the development of future
                            engineers through practical,
                            multidisciplinary experience.
                        </p>

                    </article>

                    <article class="info-card">

                        <h3>Build Connections</h3>

                        <p>
                            Connect your organization with
                            motivated students and explore
                            partnership opportunities.
                        </p>

                    </article>

                </div>

                <div class="center"
                    style="margin-top:40px">

                    <h3>
                        Interested in Partnering With Us?
                    </h3>

                    <p>
                        Reach out to discuss sponsorship opportunities.
                    </p>

                    <p>
                        <strong>${EMAIL}</strong>
                    </p>

                    ${button(
                        "Contact Our Team →",
                        "contact.html?subject=Sponsorship%20Inquiry#message"
                    )}

                </div>

            </div>

        </section>

        <section class="section center">

            <div class="container">

                <h2 class="underline">
                    Thank You to Our Supporters
                </h2>

                <p>
                    We are grateful to everyone who
                    contributes to the success of our team.
                </p>

            </div>

        </section>

        ${cta(
            "Let's Build Something Together",
            "Interested in sponsoring our team? Contact us to discuss partnership opportunities.",
            "Contact Our Team →",
            "contact.html?subject=Sponsorship%20Inquiry#message"
        )}
    `;
}

/* NEWSLETTER PAGE */

function newsletterPage() {
    return `
        ${pageHero(
            "Letters from the Canoe",
            "The stories, people and engineering behind McGill Concrete Canoe.",
            "The Latest From Our Team"
        )}

        <section class="section">

            <div class="container">

                <div class="newsletter-box">

                    <p class="eyebrow">
                        Coming Soon
                    </p>

                    <h2 class="underline">
                        Stay in the Loop
                    </h2>

                    <p>
                        Our newsletter will share updates from
                        our subteams, behind-the-scenes stories,
                        competition highlights and milestones
                        throughout the year.
                    </p>

                    <p>
                        Our newsletter archive will be available
                        here once the first issue is published.
                    </p>

                    ${button(
                        "Follow Us on Instagram →",
                        INSTAGRAM
                    )}

                </div>

            </div>

        </section>

        <section class="section center">

            <div class="container">

                <h2 class="underline">
                    Newsletter Archive
                </h2>

                <p>
                    No issues published yet.
                    Check back soon!
                </p>

                <!--
                FUTURE NEWSLETTER EXAMPLE:

                <article class="info-card">
                    <h3>December 2026</h3>

                    <a class="btn"
                        href="assets/newsletters/december-2026.pdf"
                        target="_blank">
                        Read Newsletter
                    </a>
                </article>
                -->

            </div>

        </section>
    `;
}

/* CONTACT PAGE */

function contactPage() {

    const mapEmbed =
        "https://maps.google.com/maps?q=" +
        encodeURIComponent(MAP_QUERY) +
        "&t=&z=17&ie=UTF8&iwloc=&output=embed";

    const mapLink =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(MAP_QUERY);

    return `
        ${pageHero(
            "Contact Us",
            "We'd love to hear from you."
        )}

        <section class="section">

            <div class="container contact-layout">

                <div class="contact-details">

                    <h2 class="underline">
                        Let's Get in Touch
                    </h2>

                    <p>
                        Whether you're interested in joining
                        our team, becoming a sponsor or
                        learning more about our projects,
                        feel free to reach out.
                    </p>

                    <h3>Email Us</h3>

                    <p>
                        <a href="contact.html#message">
                            ${EMAIL}
                        </a>
                    </p>

                    ${button(
                        "Send an Email →",
                        "#message"
                    )}

                    <h3 style="margin-top:30px">
                        Instagram
                    </h3>

                    <p>
                        <a href="${INSTAGRAM}"
                            target="_blank"
                            rel="noopener noreferrer">
                            @mcgillconcretecanoe
                        </a>
                    </p>

                    <div class="land-acknowledgment">

                        <h3>Land Acknowledgment</h3>

                        <p>
                            We would like to acknowledge that
                            McGill University is located on
                            unceded Indigenous lands.
                            The Kanien’kehá:ka Nation is
                            recognized as the custodians of
                            the lands and waters on which we
                            gather for our activities.
                        </p>

                        <p>
                            Tiohtià:ke/Montréal is historically
                            known as a gathering place for
                            many First Nations. Today, it is
                            home to a diverse population of
                            Indigenous and other peoples.
                        </p>

                        <p>
                            We respect the continued connections
                            with the past, present and future
                            in our ongoing relationships with
                            Indigenous and other peoples within
                            the Montreal community.
                        </p>

                    </div>

                </div>

                <form class="contact-form"
                    id="message"
                    action="https://formsubmit.co/${EMAIL}"
                    method="POST">

                    <h2>Send Us a Message</h2>

                    <input type="hidden"
                        name="_next"
                        value="https://mcgillconcretecanoe.github.io/mcgill-concrete-canoe/thanks.html">

                    <input type="hidden"
                        name="_template"
                        value="table">

                    <input type="text"
                        name="_honey"
                        style="display:none"
                        tabindex="-1"
                        autocomplete="off">

                    <label for="name">
                        Your Name
                    </label>

                    <input id="name"
                        name="name"
                        type="text"
                        autocomplete="name"
                        placeholder="Your name"
                        required>

                    <label for="email">
                        Your Email
                    </label>

                    <input id="email"
                        name="email"
                        type="email"
                        autocomplete="email"
                        placeholder="Your email address"
                        required>

                    <label for="subject">
                        Subject
                    </label>

                    <input id="subject"
                        name="_subject"
                        type="text"
                        placeholder="What is your message about?"
                        required>

                    <label for="message-text">
                        Message
                    </label>

                    <textarea id="message-text"
                        name="message"
                        placeholder="Write your message here..."
                        required></textarea>

                    <button class="btn"
                        type="submit">
                        Send Message →
                    </button>

                    <p class="form-note">
                        If the form is unavailable,
                        <a href="mailto:${EMAIL}">
                            email us directly
                        </a>.
                    </p>

                </form>

            </div>

        </section>

        <section class="section" id="location">

            <div class="container center">

                <h2 class="underline">
                    Where to Find Us
                </h2>

                <p>
                    McConnell Engineering Building<br>
                    McGill University<br>
                    Montréal, Québec, Canada
                </p>

                <iframe class="map-frame"
                    title="McConnell Engineering Building Google Map"
                    src="${mapEmbed}"
                    loading="lazy"
                    allowfullscreen
                    referrerpolicy="no-referrer-when-downgrade">
                </iframe>

                <div style="margin-top:25px">

                    <a class="btn btn-outline"
                        href="${mapLink}"
                        target="_blank"
                        rel="noopener noreferrer">
                        Open in Google Maps →
                    </a>

                </div>

            </div>

        </section>
    `;
}

/* JOIN PAGE */

function joinPage() {
    return `
        ${pageHero(
            "Join Our Team",
            "Build something extraordinary."
        )}

        <section class="section">

            <div class="container split-layout">

                <div>

                    <h2 class="underline">
                        Make Your Mark
                    </h2>

                    <p>
                        Interested in engineering, design,
                        construction, business, communications
                        or paddling?
                    </p>

                    <p>
                        McGill Concrete Canoe offers opportunities
                        to develop practical skills, meet new people
                        and contribute to a multidisciplinary
                        engineering project.
                    </p>

                    ${button(
                        "Contact Us About Joining →",
                        "contact.html?subject=Joining%20the%20Team#message"
                    )}

                </div>

                ${photo(
                    "captains-wide.png",
                    "McGill Concrete Canoe team",
                    "organic-photo"
                )}

            </div>

        </section>

        ${subteamCards()}

        ${cta(
            "Ready to Get Involved?",
            "Reach out to learn more about recruitment and joining the team.",
            "Get in Touch →",
            "contact.html?subject=Joining%20the%20Team#message"
        )}
    `;
}

/* LOAD THE CORRECT PAGE */

const pages = {
    "index.html": homePage,
    "about.html": aboutPage,
    "team.html": teamPage,
    "canoe.html": canoePage,
    "competition.html": competitionPage,
    "sponsors.html": sponsorsPage,
    "newsletter.html": newsletterPage,
    "contact.html": contactPage,
    "join.html": joinPage
};

const renderPage =
    currentPage === "thanks.html"
        ? () =>
            pageHero(
                "Thank You!",
                "Your message has been submitted. We look forward to hearing from you."
            ) +
            `<section class="section center">
                ${button("Return Home →", "index.html")}
            </section>`
        : (pages[currentPage] || homePage);

document.getElementById("app").innerHTML =
    header() +
    `<main>${renderPage()}</main>` +
    footer();

/* MOBILE NAVIGATION */

const menuButton =
    document.querySelector(".menu-toggle");

const navLinks =
    document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {

    const isOpen =
        navLinks.classList.toggle("open");

    menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );
});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );
    });
});

/* AUTOMATIC CONTACT SUBJECT */

const subjectField =
    document.getElementById("subject");

if (subjectField) {

    const params =
        new URLSearchParams(location.search);

    if (params.has("subject")) {
        subjectField.value =
            params.get("subject");
    }
}

/* IMAGE FILENAME FALLBACK */

document.querySelectorAll("img").forEach(img => {

    const original =
        img.getAttribute("src");

    if (!original) return;

    const candidates = [original];

    if (!/\.(png|jpg|jpeg|webp)$/i.test(original)) {

        candidates.push(original + ".png");
        candidates.push(original + ".jpg");
        candidates.push(original + ".jpeg");
    }

    if (original.includes("Amber%20Ngyuen")) {

        const corrected =
            original.replace("Ngyuen", "Nguyen");

        candidates.push(corrected);
        candidates.push(corrected + ".png");
        candidates.push(corrected + ".jpg");
        candidates.push(asset("12.png"));
    }

    let attempt = 0;

    function retryImage() {

        attempt++;

        if (attempt < candidates.length) {
            img.src = candidates[attempt];
        }
    }

    img.addEventListener("error", retryImage);

    if (img.complete && img.naturalWidth === 0) {
        retryImage();
    }
});

/* SECTION LINKS */

if (location.hash) {

    requestAnimationFrame(() => {

        const target =
            document.getElementById(
                decodeURIComponent(
                    location.hash.slice(1)
                )
            );

        if (target) {
            target.scrollIntoView();
        }
    });
}
