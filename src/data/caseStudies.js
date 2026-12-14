// Case study content carried over from the v1 portfolio. Each study keeps the
// framing question that appears on the home cards, plus the mission / role /
// outcome copy that drove the v1 section components.

export const CASE_STUDIES = [
    {
        slug: "running-aus",
        title: "Running AUS",
        company: "uwm",
        companyName: "United Wholesale Mortgage (UWM)",
        role: "UX Designer",
        year: "2025",
        audience: "Underwriters",
        question: "could run AUS from anywhere in their loan?",
        cover: "/bolt/Bolt.png",
        accent: "#f2a71b",
        mission: {
            label: "Mission",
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
        sections: [
            {
                id: "origin",
                label: "How the Project Came to be",
                title: "Pivoting from the Initial Redesign Ask to Better Fit the Use Case",
                body: [
                    "It started when I was tasked with redesigning the Final Review page in Bolt. We were deep in the weeds of the infamous \"Get out of Edge\" project where all of the functionality in our legacy underwriting system Edge needed to be moved into our newer underwriting system, Bolt. So the ask was simple: add all of the AUS functionality that exists in Edge into the Final Review Page in Bolt.",
                    "After designing an initial mock-up and presenting to stakeholders, we started to get a pulse that the final review page might not be the best place for AUS. Stakeholders were struggling with the concept because, many of them being former underwriters, they knew that AUS was not only run as a final step but run many times throughout the life of the loan. So it felt weird to navigate away to a page called \"Final Review\" anytime you needed to run AUS.",
                ],
                images: ["/aus/Old-AUS.png", "/aus/Initial-Final-Review-Page.png"],
            },
            {
                id: "concept",
                label: "The Concept",
                title: "An Action Bar That Follows the Underwriter Through the Loan",
                body: [
                    "Instead of a destination page, AUS became a persistent action bar — available from any page in the loan, with its own loading, result, and history states.",
                ],
                images: ["/aus/Action-Bar-Full.png", "/aus/Run-AUS-Modal.png", "/aus/AUS-History-Full.png"],
            },
            {
                id: "results",
                label: "Results",
                title: "Previous Results and Status, In Context",
                body: [
                    "Underwriters can see the previous result, the reference numbers tied to it, and the full run history without leaving the page they were working on.",
                ],
                images: ["/aus/Prev-Result-Good.png", "/aus/New-Status-Highlight.png"],
            },
        ],
    },
    {
        slug: "yerbba-report",
        title: "The Yerbba Report",
        company: "yerbba",
        companyName: "Yerbba",
        role: "Designer, Researcher & Front-End Dev",
        year: "2022 - 2024",
        audience: "Breast cancer patients",
        question: "understood all of their unique treatment options?",
        cover: "/report/Treatment-Options-Main-Content.png",
        coverMobile: "/report/Mobile-Options-1.png",
        accent: "#2f8f78",
        mission: {
            label: "Mission",
            title: "Redesign and build a Yerbba Report that breast cancer patients will buy and use",
            bullets: [
                "Assess the UX of the old Yerbba Report for untapped value",
                "Research the needs of breast cancer patients to determine what they value enough to pay for",
                "Iterate and test designs to produce a high-fidelity prototype",
                "Build and launch the Yerbba Report",
            ],
        },
        myRole: [
            "Sole researcher. Plan and conduct usability tests and user interviews. Explore product-market fit of big-picture ideas. Build test-ready, dynamic prototypes.",
            "Sole designer. Sketch ideas. Wireframe leading candidates. Present designs. Create design system. Take product from lo-fi to hi-fi.",
            "Sole front-end developer. Determine back-end requirements. Convert designs into pixel-perfect code. Adjust design details on the fly as needed.",
        ],
        sections: [
            {
                id: "research",
                label: "Research",
                title: "What Do Patients Actually Value Enough to Pay For?",
                body: [
                    "I ran interviews and usability tests against the old report to find the untapped value, then mapped what patients needed against what we could generate.",
                ],
                images: ["/report/Options-Research.png", "/report/Research-Screenshots.png"],
            },
            {
                id: "categories",
                label: "Information Architecture",
                title: "Restructuring Treatment Categories",
                body: [
                    "The old categories mirrored our data model, not the patient's mental model. Rebuilding the category relationships was the single biggest unlock.",
                ],
                images: ["/report/Old-Categories.png", "/report/New-Categories.png", "/report/Category-Relationships.png"],
            },
            {
                id: "design-system",
                label: "Design System",
                title: "A System Built to Be Coded",
                body: [
                    "Since I was also the front-end developer, the design system was built with implementation in mind from the start.",
                ],
                images: ["/report/Colors.svg", "/report/Buttons.svg", "/report/Icons.svg"],
            },
            {
                id: "launch",
                label: "Launch",
                title: "Six Months of Design, Eight Months of Front-End",
                body: [
                    "Following the 6 month design process, it took me about 8 months to develop the front-end. 6 to code the product itself and then another 2 to layer on the pricing system on top. I learned a lot in this process about how designs transfer to code, what makes a good handoff, and how missteps in the design process can slow down development.",
                    "Unfortunately, I never got to see how this product was received by a large community of users. At the time of launch, our marketing campaign was far from ready. However we did have a small trickle of users coming in from our YouTube channel and what we saw from them was positive.",
                ],
                images: ["/report/Final-Options.png", "/report/Landing-Site.png"],
            },
        ],
    },
    {
        slug: "ai-manual-review",
        title: "AI Manual Review",
        company: "yerbba",
        companyName: "Yerbba",
        role: "Designer, Researcher & Front-End Dev",
        year: "2023 - 2024",
        audience: "Yerbba employees",
        question: "could review AI-generated reports all in one screen?",
        cover: "/Manual-Review-Snapshot-2.png",
        accent: "#5b6ee1",
        mission: {
            label: "Mission",
            title: "Create an internal tool for the Yerbba team to review and approve AI-generated breast cancer reports",
            bullets: [
                "Flexible — set of actions to account for unpredictable AI results",
                "Efficient — flow to get reports out the door quickly and maximize the chances of converting each user",
                "Visible — system status to give the reviewer every scrap of information needed to make decisions",
            ],
        },
        myRole: [
            "Sole researcher. Conduct stakeholder interviews with CEO to map out reviewer journey. Listen. Question.",
            "Sole designer. Ideate, wireframe, and present.",
            "Sole front-end developer. Determine back-end requirements. Convert designs to code. Adjust design details on the fly as needed.",
        ],
        sections: [
            {
                id: "problem",
                label: "The Problem",
                title: "Reviewing AI Output Across Too Many Screens",
                body: [
                    "Reviewers were bouncing between medical records, generated output, and the live report to approve a single document.",
                ],
                images: ["/manReview/Medical-Records.png", "/manReview/Reports-Page.png"],
            },
            {
                id: "process",
                label: "Process",
                title: "Mapping the Reviewer Journey",
                body: [
                    "Stakeholder interviews with the CEO — the only person doing manual reviews — drove the entire flow.",
                ],
                images: ["/manReview/Process.svg", "/manReview/Web-Report-Flows.svg"],
            },
            {
                id: "version-control",
                label: "Version Control",
                title: "Diffing AI Generations",
                body: [
                    "Because AI output was unpredictable, the tool needed a version picker, a change log, and a diff view so reviewers could see exactly what moved between generations.",
                ],
                images: ["/manReview/AI-Version-Picker.png", "/manReview/Diff-Checker.png", "/manReview/Change-Log.png"],
            },
            {
                id: "results",
                label: "Results",
                title: "Measured in CEO Feedback",
                body: [
                    "Since the CEO was the only one doing manual reviews, the only measure of success I had was his feedback. And there was always more to improve!",
                ],
                images: ["/manReview/Beltran-Proof.jpg"],
            },
        ],
    },
    {
        slug: "ehr-signup",
        title: "EHR Signup",
        company: "yerbba",
        companyName: "Yerbba",
        role: "Designer, Researcher & Front-End Dev",
        year: "2023",
        audience: "Breast cancer patients",
        question: "could connect their health records while understanding and trusting the system?",
        cover: "/signup/Search-Results-Card.png",
        accent: "#c2563f",
        mission: {
            label: "Mission",
            title: "Redesign and build a sign up flow that increases the percentage of people who get their Yerbba Report",
            bullets: [
                "Increase the percentage of people who perceive Yerbba as trustworthy",
                "Increase the percentage of people who are able to find their health system",
                "Reduce drop-off when the user is redirected to their patient portal",
            ],
        },
        myRole: [
            "Sole researcher. Plan and conduct usability tests and user interviews. Explore product-market fit of big-picture ideas. Build test-ready, dynamic prototypes.",
            "Sole designer. Sketch ideas. Wireframe leading candidates. Present designs. Create design system. Take product from lo-fi to hi-fi.",
            "Sole front-end developer. Determine back-end requirements. Convert designs into pixel-perfect code. Adjust design details on the fly as needed.",
        ],
        sections: [
            {
                id: "trust",
                label: "Trust",
                title: "Asking for Medical Records Without Losing the User",
                body: [
                    "Connecting an EHR asks a patient to hand over their most sensitive data to a startup they just met. The flow had to earn that before it asked.",
                ],
                images: ["/signup/Sign-Up.png", "/signup/Connection-Steps.png"],
            },
            {
                id: "search",
                label: "Flexible Search",
                title: "Finding Your Health System, However You Think About It",
                body: [
                    "Patients searched by hospital, by city, by state, and by system name — often not knowing which one their records lived under. The results had to accept all of it.",
                ],
                images: ["/signup/Starting-Search.png", "/signup/Search-Results.png", "/signup/Result-System.png"],
            },
            {
                id: "errors",
                label: "Error Handling",
                title: "When the Portal Redirect Fails",
                body: [
                    "The biggest drop-off was the handoff to the patient portal. Error states had to explain what happened and what to do next.",
                ],
                images: ["/signup/Error-Handling-1.png", "/signup/Error-Handling-2.png"],
            },
            {
                id: "results",
                label: "Results",
                title: "10% — or Really 33%",
                body: [
                    "Based off of data from a Google Analytics funnel that I built, roughly 10% of users that started the new sign up process connected to their records and got their report. The true number was more like 33% if you factor out people that never had a chance of connecting to their system (anyone outside the U.S. or outside of Epic and Cerner).",
                    "But that still doesn't account for half of the users dropping off at the sign up page. That must be a design issue. The honest caveat: I never documented the numbers before starting this project. I'm fairly certain that the new sign up process was better due to all the usability testing I did, but I can't prove it, and I don't know how much better.",
                ],
                images: ["/signup/Funnel.svg", "/signup/Finish-Sign-Up.png"],
            },
        ],
    },
]

export function getCaseStudy(slug) {
    return CASE_STUDIES.find((study) => study.slug === slug)
}
