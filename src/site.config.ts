// ──────────────────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update your site. Everything the page shows lives here.
//  No HTML knowledge needed — just change the text between the quotes.
// ──────────────────────────────────────────────────────────────────────────

export const site = {
  // The lab name shown in the header and browser tab.
  labName: "The Mwirigi Lab",

  // One-line tagline under the lab name on the home page.
  tagline: "Proteomics & biomarker discovery in human disease",

  // Institution / department (shown in the footer).
  institution: "Department of —, [Your University]",

  // Contact email shown in the footer.
  email: "juliedoz.mukiri@gmail.com",

  // The big intro paragraph(s) on the home page. Add as many as you like.
  about: [
    "We use high-throughput proteomics — including Olink Explore HT — to find protein signatures that separate disease states and reveal the biology underneath them.",
    "Our work combines careful experimental design with rigorous statistical analysis in R, turning thousands of protein measurements into hypotheses you can actually test at the bench.",
  ],

  // Short highlight cards on the home page. Add, remove, or edit freely.
  highlights: [
    {
      title: "Proteomic biomarker discovery",
      body: "Identifying differentially expressed proteins between clinical groups using robust, reproducible pipelines.",
    },
    {
      title: "Rigorous statistics",
      body: "Fixed-effects modeling with limma, careful normalization, and honest reporting of effect sizes and uncertainty.",
    },
    {
      title: "Translational focus",
      body: "Connecting protein-level findings back to mechanism and clinical meaning.",
    },
  ],

  // ── RESEARCH PAGE ───────────────────────────────────────────────────────
  // Each entry becomes a section on the Research page.
  research: {
    intro:
      "Our research sits at the intersection of high-throughput proteomics, careful study design, and translational biology. Below are the main themes we work on.",
    areas: [
      {
        title: "Plasma proteomics of disease severity",
        body: "Using Olink Explore HT to compare protein profiles across clinical severity groups and pinpoint the proteins that track with progression.",
      },
      {
        title: "Reproducible analysis pipelines",
        body: "Building transparent, well-documented R workflows — normalization, quality control, and differential expression with limma — so every result can be traced and reproduced.",
      },
      {
        title: "From signature to mechanism",
        body: "Following up candidate proteins with pathway analysis and the literature to turn statistical hits into testable biological hypotheses.",
      },
    ],
  },

  // ── PEOPLE PAGE ─────────────────────────────────────────────────────────
  // Add a member per entry. `photo` is optional — drop an image in /public
  // (e.g. /public/people/jane.jpg) and set photo: "/people/jane.jpg".
  people: [
    {
      name: "[PI Name], PhD",
      role: "Principal Investigator",
      bio: "Leads the lab's proteomics and biomarker-discovery program.",
      photo: "",
    },
    {
      name: "Julie Mukiri",
      role: "Researcher",
      bio: "Works on Olink proteomics and statistical analysis in R.",
      photo: "",
    },
  ],

  // ── PUBLICATIONS PAGE ───────────────────────────────────────────────────
  // Add one entry per paper. `link` is optional (DOI or PubMed URL).
  publications: [
    {
      authors: "Author A, Author B, Mwirigi J, et al.",
      title: "Example paper title goes here.",
      venue: "Journal Name",
      year: 2025,
      link: "",
    },
  ],
};
