// Publications list, current-section highlight in the sidebar, footer year.

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  renderPublications(PUBLICATIONS);
  highlightCurrentSection();
});

/* ======== PUBLICATIONS DATA ======== */
const PUBLICATIONS = [
  {
    title: "Predicting Fairness of ML Software Configurations",
    authors: "<strong>Salvador Robles</strong>, Verya Monjezi, Vladik Kreinovich, Ashutosh Trivedi, Saeid Tizpaz-Niari",
    venue: "Proceedings of the 20th Intl Conference on Predictive Models and Data Analytics in Software Engineering (PROMISE 2024)",
    year: 2024,
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2404.19100" },
      { label: "Presentation", href: "https://youtu.be/IfKBoBR7RTE" },
    ],
    note: "",
  },
  {
    title: "When is Deep Learning Better and When Is Shallow Learning Better: Qualitative Analysis",
    authors: "<strong>Salvador Robles</strong>, Martine Ceberio, Vladik Kreinovich",
    venue: "International Journal of Parallel, Emergent and Distributed Systems (IJPEDS 2022)",
    year: 2022,
    links: [
      { label: "PDF", href: "papers/When Is Deep Learning Better and When Is Shallow Learning Better.pdf" }
    ],
  },
  {
    title: "How to Get the Most Accurate Measurement-Based Estimates",
    authors: "<strong>Salvador Robles</strong>, Martine Ceberio, Vladik Kreinovich",
    venue: "Uncertainty, Constraints, and Decision Making, Springer, 2023 (pp. 165-175)",
    year: 2023,
    links: [
      { label: "PDF", href: "papers/How to Get the Most Accurate Measurement-Based Estimates.pdf" }
    ],
  },
  {
    title: "Computing the Range of a Function-of-Few-Linear-Combinations Under Linear Constraints: A Feasible Algorithm",
    authors: "<strong>Salvador Robles</strong>, Martine Ceberio, Vladik Kreinovich",
    venue: "Proceedings of the 15th International Workshop on Constraint Programming and Decision Making (CoProD 2022)",
    year: 2022,
    links: [
      { label: "PDF", href: "papers/Computing the Range of a Function-of-Few-Linear-Combinations.pdf" }
    ],
  },
  {
    title: "Why Model Order Reduction",
    authors: "<strong>Salvador Robles</strong>, Martine Ceberio, Vladik Kreinovich",
    venue: "Decision Making under Uncertainty and Constraints: A Why Book, Springer, 2023 (pp. 233-237)",
    year: 2023,
    links: [
      { label: "PDF", href: "papers/Why Model Order Reduction.pdf" }
    ],
  },
  {
    title: "Foundations of Neural Networks explain the Success of the 'Surrogate' Approach to Ordinal Regression - and Recommend What's Next",
    authors: "<strong>Salvador Robles</strong>, Martine Ceberio, Vladik Kreinovich",
    venue: "Submitted (book chapter)",
    year: 2023,
    links: [
      { label: "PDF", href: "papers/Foundations of Neural Networks Explain the Empirical Success.pdf" }
    ],
  },
];

/* ======== PUBLICATIONS RENDERING ======== */
// Rendered as a numbered citation list, newest first.
function renderPublications(items) {
  const list = document.getElementById("pub-list");
  list.innerHTML = items
    .slice()
    .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title))
    .map(pub => {
      const links = (pub.links || [])
        .map(l => `<a href="${encodeURI(l.href)}" target="_blank" rel="noopener">${sanitize(l.label)}</a>`)
        .join(" ");
      return `
        <li>
          <span class="pub-title">${sanitize(pub.title)}.</span>
          <span class="pub-authors">${pub.authors}.</span>
          <span class="pub-venue">${sanitize(pub.venue)}${pub.venue.includes(String(pub.year)) ? "" : ", " + pub.year}.</span>
          ${pub.note ? `<span class="pub-note">${sanitize(pub.note)}</span>` : ""}
          <span class="pub-links">${links}</span>
        </li>`;
    })
    .join("");
}

/* ======== SIDEBAR: MARK THE SECTION IN VIEW ======== */
function highlightCurrentSection() {
  const links = [...document.querySelectorAll(".toc a")];
  const sections = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if (!("IntersectionObserver" in window) || !sections.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + entry.target.id));
    });
  }, { rootMargin: "-30% 0px -60% 0px" });

  sections.forEach(s => observer.observe(s));
}

/* ======== UTILS ======== */
function sanitize(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
