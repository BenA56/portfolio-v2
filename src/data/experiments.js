// Personal AI experiments. Each card opens a modal laid out like a LinkedIn
// post — visual on the left, write-up on the right.
//
// NOTE: `post` copy is draft, written from what each project actually does.
// Replace with the real LinkedIn text. `screenshot: null` falls back to a
// generated thumbnail — drop a file in /public/experiments/ to use a real one.

export const EXPERIMENTS = [
    {
        key: "nba-draft-tracker",
        title: "NBA Draft Tracker",
        badge: "Live Dashboard",
        url: "https://nba-draft-tracker.netlify.app/",
        screenshot: null,
        blurb: "A live standings board for a two-person NBA team draft.",
        post: [
            "Two people draft fifteen NBA teams each and then spend the whole season arguing about who is actually ahead, because nobody wants to add up sixty win totals by hand.",
            "So I built the thing that adds them up. It pulls current records, splits them by who drafted whom, and settles the argument every morning.",
        ],
    },
    {
        key: "imf-mask-creation",
        title: "IMF Mask Creator",
        badge: "Prototype",
        url: "https://imf-mask-creation.netlify.app/",
        screenshot: null,
        blurb: "A fictional Mission: Impossible console for fabricating a mask.",
        post: [
            "A fictional Impossible Missions Force console for building a mask: pick the agent who wears it, pick the person to impersonate, and score how well the substitution will actually hold up.",
            "It was an excuse to design under a strong aesthetic constraint — everything had to feel like equipment, not a web app.",
        ],
    },
    {
        key: "placeholder",
        title: "Next experiment",
        badge: "In progress",
        url: null,
        screenshot: null,
        placeholder: true,
        blurb: "Something's in the works here.",
        post: [],
    },
]
