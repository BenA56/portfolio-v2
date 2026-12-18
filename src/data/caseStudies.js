// Case studies are scoped to a *problem*, not a project. The v1 portfolio had
// "The Yerbba Report" as one entry covering several distinct design problems;
// it splits here into the treatment-journey and treatment-options studies.
//
// Each entry drives two surfaces:
//   - the scroll panel on the home page (headline, summary, pills, media)
//   - the detail shell at /work/:slug (mission, myRole)

export const CASE_STUDIES = [
    {
        slug: "underwriting-action-bar",
        name: "Underwriting Action Bar",
        headline: "Making underwriter actions globally accessible",
        summary:
            "AUS wasn't a final step — underwriters ran it over and over across the life of a loan. I pivoted the ask away from redesigning a destination page and turned it into an action bar that travels with them, carrying its own loading, result, and history states.",
        pills: ["B2B", "Fintech"],
        company: "uwm",
        companyName: "United Wholesale Mortgage",
        year: "2025",
        // Just the two pieces of the idea: the bar, then the popover that
        // opens out of it. Rendered as a sequence so the bar lands first and
        // the popover rises above it, the way it does in the product.
        mediaMode: "sequence",
        // Both cut out of their screenshots with transparent backgrounds, so
        // they float on the page under a CSS shadow rather than sitting in a
        // framed card.
        media: [
            "/aus/Action-Bar-Selected.png",
            "/aus/Run-AUS-Popover.png",
        ],
        mission: {
            title: "Let underwriters run AUS from anywhere in the loan, not just the Final Review page",
            bullets: [
                "Audit where AUS actually gets run across the life of a loan",
                "Pivot the redesign ask away from the Final Review page",
                "Design an action bar that travels with the underwriter",
                "Surface previous results and run history in context",
            ],
        },
        myRole: [
            "Sole designer. Mock up the initial Final Review redesign, present to stakeholders, then pivot the concept.",
            "Researcher. Interview former underwriters on the real AUS cadence.",
            "Collaborator. Partner with engineering on in-bar loading and status states.",
        ],
    },
    {
        slug: "treatment-journey",
        name: "Breast Cancer Treatment Journey",
        headline: "Giving breast cancer patients an overview of their treatment journey",
        summary:
            "Patients wanted to see what the next few years of their life would look like — work, family, the ripple effects of a diagnosis. Fitting that much abstract information into one visual took several rounds of ideation that got too coded to read, then testing with people outside the project to find the version that landed.",
        pills: ["B2C", "Healthcare"],
        company: "yerbba",
        companyName: "Yerbba",
        year: "2022 - 2024",
        // Just the two rows of treatment cards, stacked and revealed in order
        // (pre-surgery, then surgical) to keep the focus on the cards alone.
        mediaMode: "rows",
        media: [
            "/report/Treatment-Row-PreSurgery.png",
            "/report/Treatment-Row-Surgical.png",
        ],
        mission: {
            title: "Paint the bigger picture of a patient's treatment journey in a single visual",
            bullets: [
                "Research what patients actually want to see about the years ahead",
                "Ideate visualizations that hold a lot of abstract information",
                "Test with people outside the project to catch coded thinking",
                "Iterate to a final version that reads at a glance",
            ],
        },
        myRole: [
            "Sole researcher. Plan and conduct usability tests and user interviews. Build test-ready, dynamic prototypes.",
            "Sole designer. Sketch ideas. Wireframe leading candidates. Take the visual from lo-fi to hi-fi.",
            "Sole front-end developer. Convert designs into pixel-perfect code.",
        ],
    },
    {
        slug: "treatment-options",
        name: "Breast Cancer Treatment Options",
        headline: "Giving breast cancer patients a reason to explore specific treatment options",
        summary:
            "Every chemotherapy regimen has its own tradeoffs — more aggressive against the cancer, harsher to live through. These inner options were nuggets of gold, but nobody had the instinct to click the cards holding them. Adding a hook and a way to compare turned the most-missed feature into the star of the report.",
        pills: ["B2C", "Healthcare"],
        company: "yerbba",
        companyName: "Yerbba",
        year: "2022 - 2024",
        // Two tabs of the mobile comparison tool (Values, Timing), side by side
        // and cropped to their top two thirds. They slide up left to right.
        mediaMode: "screens",
        media: [
            "/report/Mobile-Options-1.png",
            "/report/Mobile-Options-4.png",
        ],
        // The phone screens are too tall for the detail page's wide hero.
        heroImage: "/report/Option-Modal.png",
        mission: {
            title: "Make the inner treatment options discoverable enough to become the star of the report",
            bullets: [
                "Diagnose why nobody clicked the option cards",
                "Design a hook that signals there is more underneath",
                "Add a comparison tool so tradeoffs can be weighed side by side",
                "Test until discoverability holds across rounds",
            ],
        },
        myRole: [
            "Sole researcher. Run the usability tests that surfaced the discoverability failure.",
            "Sole designer. Ideate the hook and comparison patterns, iterate through several rounds.",
            "Sole front-end developer. Build the option modal and comparison tool.",
        ],
    },
    {
        slug: "version-control",
        name: "Yerbba Internal Tool",
        headline: "Creating a version control system for medical reports",
        summary:
            "AI output was unpredictable, so reviewers needed to see exactly what moved between generations before approving a medical report. I built a version picker, a change log, and a diff view into one screen — replacing a review that had been spread across medical records, generated output, and the live report.",
        pills: ["B2B", "Healthcare"],
        company: "yerbba",
        companyName: "Yerbba",
        year: "2023 - 2024",
        media: [
            "/manReview/AI-Version-Picker.png",
            "/manReview/Diff-Checker.png",
            "/manReview/Change-Log.png",
        ],
        mission: {
            title: "Create an internal tool for the Yerbba team to review and approve AI-generated breast cancer reports",
            bullets: [
                "Flexible — a set of actions that accounts for unpredictable AI results",
                "Efficient — a flow that gets reports out the door quickly",
                "Visible — system status giving the reviewer every scrap of information needed",
            ],
        },
        myRole: [
            "Sole researcher. Conduct stakeholder interviews with the CEO to map the reviewer journey. Listen. Question.",
            "Sole designer. Ideate, wireframe, and present.",
            "Sole front-end developer. Determine back-end requirements. Convert designs to code.",
        ],
    },
    {
        slug: "user-onboarding",
        name: "Yerbba User Onboarding",
        headline: "Making it easy for patients to find their healthcare system",
        summary:
            "Connecting an EHR asks a patient to hand their most sensitive records to a startup they just met. Patients searched by hospital, by city, by state, by system — often not knowing which one held their records — so the search had to accept all of it while the flow earned enough trust to justify the ask.",
        pills: ["B2C", "Healthcare"],
        company: "yerbba",
        companyName: "Yerbba",
        year: "2023",
        media: [
            "/signup/Search-Results.png",
            "/signup/Result-System.png",
            "/signup/Connection-Steps.png",
        ],
        mission: {
            title: "Redesign and build a sign up flow that increases the percentage of people who get their Yerbba Report",
            bullets: [
                "Increase the percentage of people who perceive Yerbba as trustworthy",
                "Increase the percentage of people who are able to find their health system",
                "Reduce drop-off when the user is redirected to their patient portal",
            ],
        },
        myRole: [
            "Sole researcher. Plan and conduct usability tests and user interviews. Build test-ready, dynamic prototypes.",
            "Sole designer. Sketch ideas. Wireframe leading candidates. Create design system.",
            "Sole front-end developer. Determine back-end requirements. Convert designs into pixel-perfect code.",
        ],
    },
]

// The intro deck teases four of the five studies. Order runs front-to-back.
export const DECK_IMAGES = [
    "/aus/Action-Bar-Full.png",
    "/report/Treatment-Options.png",
    "/report/Option-Modal.png",
    "/signup/Search-Results.png",
]

export function getCaseStudy(slug) {
    return CASE_STUDIES.find((study) => study.slug === slug)
}

// Nav groups studies under the company they were done at, in scroll order.
export function groupByCompany() {
    const groups = []

    for (const study of CASE_STUDIES) {
        const existing = groups.find((g) => g.key === study.company)
        if (existing) {
            existing.studies.push(study)
        } else {
            groups.push({
                key: study.company,
                name: study.companyName,
                studies: [study],
            })
        }
    }

    return groups
}
