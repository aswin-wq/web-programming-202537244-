const h = React.createElement;

const pages = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "nodejs", label: "Node.js" },
  { id: "projects", label: "Projects" }
];

function ProfilePhoto({ className = "" }) {
  return h("img", {
    className: `profile-photo ${className}`.trim(),
    src: "profile-photo.jpeg",
    alt: "Portrait of Khanal Aswin",
    width: 240,
    height: 240,
    onError: (event) => {
      event.currentTarget.src = "profile-placeholder.svg";
      event.currentTarget.alt = "Profile portrait";
    }
  });
}

function Header({ page }) {
  return h("header", { className: "site-header" },
    h("a", { className: "wordmark", href: "#home", "aria-label": "Khanal Aswin, home" },
      h("span", { className: "wordmark-mark", "aria-hidden": "true" }, "A"),
      h("span", null, "aswin", h("span", { className: "wordmark-dot" }, "."))
    ),
    h("nav", { className: "main-nav", "aria-label": "Main navigation" },
      pages.map((item) => h("a", {
        key: item.id,
        href: `#${item.id}`,
        className: page === item.id ? "nav-link is-active" : "nav-link",
        "aria-current": page === item.id ? "page" : undefined
      }, item.label))
    ),
    h("a", { className: "header-link", href: "https://github.com/aswin-wq", target: "_blank", rel: "noreferrer" },
      "GitHub ", h("span", { "aria-hidden": "true" }, "↗")
    )
  );
}

function HomePage() {
  return h("main", { id: "main-content", className: "page-content home-page" },
    h("section", { className: "hero-panel", "aria-labelledby": "home-title" },
      h("div", { className: "hero-copy" },
        h("p", { className: "eyebrow" }, h("span", { className: "status-dot" }), "Web programming student"),
        h("h1", { id: "home-title" }, "Hey, I'm ", h("span", { className: "highlight-name" }, "Khanal Aswin"), "."),
        h("p", { className: "hero-description" }, "I turn what I learn into thoughtful, useful experiences on the web. Currently learning, building, and finding my way around the front end."),
        h("div", { className: "hero-actions" },
          h("a", { className: "button button-primary", href: "#projects" }, "Explore my work ", h("span", { "aria-hidden": "true" }, "↗")),
          h("a", { className: "text-link", href: "#about" }, "A little about me ", h("span", { "aria-hidden": "true" }, "→"))
        ),
        h("div", { className: "hero-note" },
          h("span", { className: "note-line", "aria-hidden": "true" }),
          h("p", null, "Curiosity first. Good code follows.")
        )
      ),
      h("div", { className: "portrait-wrap" },
        h("div", { className: "portrait-backdrop", "aria-hidden": "true" }),
        h("div", { className: "portrait-card" },
          h(ProfilePhoto, { className: "hero-photo" }),
          h("div", { className: "portrait-caption" },
            h("span", { className: "caption-label" }, "A little bit of"),
            h("strong", null, "the person behind the pixels")
          )
        ),
        h("span", { className: "orbit orbit-one", "aria-hidden": "true" }),
        h("span", { className: "orbit orbit-two", "aria-hidden": "true" }),
        h("span", { className: "sparkle sparkle-one", "aria-hidden": "true" }, "✳"),
        h("span", { className: "sparkle sparkle-two", "aria-hidden": "true" }, "✳")
      )
    ),
    h("section", { className: "home-bottom", "aria-label": "Portfolio overview" },
      h("div", { className: "home-bottom-intro" },
        h("span", { className: "section-index" }, "01 / A starting point"),
        h("p", null, "A student portfolio built around the things I'm learning and the projects I'm proud to share.")
      ),
      h("div", { className: "quick-links" },
        h("a", { href: "#skills", className: "quick-link" },
          h("span", { className: "quick-icon", "aria-hidden": "true" }, "</>"),
          h("span", null, h("strong", null, "What I do"), h("small", null, "Skills & tools")),
          h("span", { className: "quick-arrow", "aria-hidden": "true" }, "↗")
        ),
        h("a", { href: "#projects", className: "quick-link" },
          h("span", { className: "quick-icon quick-icon-lime", "aria-hidden": "true" }, "↗"),
          h("span", null, h("strong", null, "What I've made"), h("small", null, "Selected projects")),
          h("span", { className: "quick-arrow", "aria-hidden": "true" }, "↗")
        )
      )
    )
  );
}

function AboutPage() {
  return h("main", { id: "main-content", className: "page-content inner-page" },
    h("div", { className: "page-heading" },
      h("p", { className: "eyebrow" }, "A little introduction"),
      h("h1", { id: "about-title" }, "The person behind the ", h("span", { className: "highlight-name" }, "pixels.")),
      h("p", { className: "page-lede" }, "I'm a student learning web programming, one project and one new idea at a time.")
    ),
    h("section", { className: "about-grid", "aria-labelledby": "about-title" },
      h("div", { className: "about-story" },
        h("p", { className: "body-copy" }, "I enjoy taking what I learn in class and turning it into something people can actually use. The best part is getting an idea to work, then refining the details until it feels right."),
        h("p", { className: "body-copy" }, "I'm building my foundation in front-end development through hands-on coursework—exploring how thoughtful design and clean code come together in the browser."),
        h("a", { href: "#projects", className: "inline-arrow" }, "See what I've been making ", h("span", { "aria-hidden": "true" }, "→"))
      ),
      h("aside", { className: "about-card" },
        h(ProfilePhoto, { className: "about-photo" }),
        h("span", { className: "card-overline" }, "Right now"),
        h("h2", null, "Learning by building."),
        h("p", null, "Growing as a developer through curiosity, practice, and plenty of browser tabs."),
        h("div", { className: "about-card-footer" }, h("span", { className: "status-dot" }), "Open to learning something new")
      )
    )
  );
}

const skillGroups = [
  { number: "01", name: "Structure", skills: ["HTML", "Semantic markup", "Accessible basics"] },
  { number: "02", name: "Visuals", skills: ["CSS", "Responsive layouts", "Flexbox & Grid"] },
  { number: "03", name: "Interaction", skills: ["JavaScript", "DOM fundamentals", "Web APIs"] },
  { number: "04", name: "Backend", skills: ["Node.js", "HTTP APIs", "JSON"] }
];

function SkillsPage() {
  return h("main", { id: "main-content", className: "page-content inner-page" },
    h("div", { className: "page-heading" },
      h("p", { className: "eyebrow" }, "Tools in my toolkit"),
      h("h1", { id: "skills-title" }, "Learning the craft, ", h("span", { className: "highlight-name" }, "one skill at a time.")),
      h("p", { className: "page-lede" }, "The building blocks I'm practicing as I grow into a web developer.")
    ),
    h("section", { className: "skills-grid", "aria-labelledby": "skills-title" },
      skillGroups.map((group) => h("article", { className: "skill-card", key: group.number },
        h("span", { className: "skill-number" }, group.number),
        h("h2", null, group.name),
        h("ul", { className: "skill-list" },
          group.skills.map((skill) => h("li", { key: skill }, h("span", { className: "skill-check", "aria-hidden": "true" }, "↗"), skill))
        )
      ))
    ),
    h("p", { className: "skills-footnote" }, h("span", { className: "status-dot" }), "This toolkit is a work in progress—and that's the fun part.")
  );
}

const projects = [
  {
    number: "01",
    name: "Book Search App",
    description: "A course project for searching and exploring books on the web.",
    label: "Search · Books",
    href: "https://github.com/aswin-wq/web-programming-202537244-/blob/main/week7/booksearch.html",
    art: "book-art"
  },
  {
    number: "02",
    name: "Responsive Campus Image",
    description: "A responsive image demo built to practice modern HTML image techniques.",
    label: "HTML · Responsive",
    href: "https://github.com/aswin-wq/web-programming-202537244-/blob/main/week9_2/responsive-picture.html",
    art: "campus-art"
  },
  {
    number: "03",
    name: "Node.js Portfolio API",
    description: "A small Node.js HTTP server that powers the live portfolio section with profile and project data.",
    label: "Node.js · HTTP API",
    href: "https://github.com/aswin-wq/web-programming-202537244-/blob/main/week14_2/server.js",
    art: "node-art"
  }
];

function ProjectsPage() {
  return h("main", { id: "main-content", className: "page-content inner-page" },
    h("div", { className: "page-heading projects-heading" },
      h("p", { className: "eyebrow" }, "A few things I've made"),
      h("h1", { id: "projects-title" }, "Small projects, ", h("span", { className: "highlight-name" }, "big lessons.")),
      h("p", { className: "page-lede" }, "Coursework and experiments that help me turn new concepts into working web experiences.")
    ),
    h("section", { className: "project-grid", "aria-labelledby": "projects-title" },
      projects.map((project) => h("article", { className: "project-card", key: project.number },
        h("a", { className: `project-art ${project.art}`, href: project.href, target: "_blank", rel: "noreferrer", "aria-label": `View ${project.name} source on GitHub` },
          h("span", { className: "project-art-label" }, project.label),
          project.art === "book-art"
            ? h("span", { className: "book-stack", "aria-hidden": "true" },
                h("span", { className: "book book-one" }), h("span", { className: "book book-two" }), h("span", { className: "book book-three" })
              )
            : project.art === "node-art"
              ? h("span", { className: "node-art-mark", "aria-hidden": "true" }, "API")
              : h("span", { className: "campus-shape", "aria-hidden": "true" },
                h("span", { className: "campus-sun" }), h("span", { className: "campus-building" }), h("span", { className: "campus-ground" })
              ),
          h("span", { className: "art-arrow", "aria-hidden": "true" }, "↗")
        ),
        h("div", { className: "project-info" },
          h("span", { className: "project-number" }, `PROJECT ${project.number}`),
          h("h2", null, project.name),
          h("p", null, project.description),
          h("a", { href: project.href, target: "_blank", rel: "noreferrer", className: "inline-arrow" }, "View project source ", h("span", { "aria-hidden": "true" }, "→"))
        )
      ))
    ),
    h("div", { className: "projects-note" },
      h("span", { className: "note-line", "aria-hidden": "true" }),
      h("p", null, "More projects will find their way here as I keep learning.")
    )
  );
}

function NodePage() {
  const [portfolio, setPortfolio] = React.useState(null);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    let active = true;

    fetch("/api/portfolio")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`The portfolio API returned HTTP ${response.status}.`);
        }
        return response.json();
      })
      .then((data) => {
        if (
          !data
          || typeof data.name !== "string"
          || typeof data.studentId !== "string"
          || typeof data.serverTime !== "string"
          || !Number.isFinite(Date.parse(data.serverTime))
          || !Array.isArray(data.projects)
          || data.projects.some((project) => (
            !project
            || typeof project.title !== "string"
            || typeof project.description !== "string"
            || !Array.isArray(project.technologies)
            || typeof project.sourceUrl !== "string"
          ))
        ) {
          throw new Error("The portfolio API returned invalid data.");
        }

        if (active) setPortfolio(data);
      })
      .catch((requestError) => {
        if (active) {
          setError(`Start the Node.js server with npm start to load live data. ${requestError.message}`);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return h("main", { id: "main-content", className: "page-content inner-page node-page" },
    h("div", { className: "page-heading" },
      h("p", { className: "eyebrow" }, "A little Node.js behind the page"),
      h("h1", { id: "nodejs-title" }, "From the server, ", h("span", { className: "highlight-name" }, "live.")),
      h("p", { className: "page-lede" }, "This page requests portfolio details from a Node.js HTTP API and displays the response here.")
    ),
    h("section", { className: "node-api-panel", "aria-labelledby": "node-api-title" },
      h("div", null,
        h("span", { className: "card-overline" }, "Backend connection"),
        h("h2", { id: "node-api-title" }, "Node.js portfolio API")
      ),
      h("div", null,
        h("p", { className: `node-api-status${error ? " is-error" : ""}`, role: "status", "aria-live": "polite" },
          error || (portfolio
            ? `Connected · ${portfolio.name} · ID ${portfolio.studentId}`
            : "Connecting to the Node.js server…")
        ),
        portfolio && h("p", { className: "node-api-time" },
          "Server time: ",
          h("time", { dateTime: portfolio.serverTime }, new Date(portfolio.serverTime).toLocaleString())
        )
      )
    ),
    portfolio && h("section", { className: "node-api-projects", "aria-labelledby": "node-projects-title" },
      h("div", { className: "page-heading" },
        h("p", { className: "eyebrow" }, "Sent by the backend"),
        h("h2", { id: "node-projects-title" }, "Projects from the API")
      ),
      h("div", { className: "node-api-grid" },
        portfolio.projects.map((project) => h("article", { className: "node-api-card", key: project.title },
          h("h3", null, project.title),
          h("p", null, project.description),
          h("ul", { className: "node-tech-list" },
            project.technologies.map((technology) => h("li", { key: technology }, technology))
          ),
          h("a", { href: project.sourceUrl, target: "_blank", rel: "noreferrer", className: "inline-arrow" },
            "View source ", h("span", { "aria-hidden": "true" }, "→")
          )
        ))
      )
    )
  );
}

const pageComponents = {
  home: HomePage,
  about: AboutPage,
  skills: SkillsPage,
  nodejs: NodePage,
  projects: ProjectsPage
};

function App() {
  const [page, setPage] = React.useState(() => window.location.hash.slice(1) || "home");

  React.useEffect(() => {
    const handleHashChange = () => setPage(window.location.hash.slice(1) || "home");
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const Page = pageComponents[page] || HomePage;

  return h(React.Fragment, null,
    h(Header, { page: pageComponents[page] ? page : "home" }),
    h(Page),
    h("footer", { className: "site-footer" },
      h("span", null, "Designed & built by Khanal Aswin"),
      h("a", { href: "#home" }, "Back to top ↑")
    )
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
