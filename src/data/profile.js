// Single source of truth for identity + contact details.
// Carried over from the v1 portfolio (src/library/contactInfo.js).

export const PROFILE = {
    name: "Ben Arteaga",
    title: "UX Designer",
    headshot: "/home/Headshot.jpg",
    bio: "Since graduating college in 2022 (Go Blue), I've been creating designs across the Healthcare and Fintech spaces. I love the challenge of creating an experience that's both intuitive to learn and efficient to use once you learn it.",
    stats: [
        { label: "Experience", value: "5 yr" },
        { label: "Products Shipped", value: "7" },
    ],
    industries: ["Mortgage", "Healthcare"],
}

export const CONTACT = {
    phoneDisplay: "231-780-8624",
    phoneRaw: "2317808624",
    email: "benarteaga1@gmail.com",
    linkedin: "https://www.linkedin.com/in/ben-arteaga-336393190/",
    resume: "/Ben_Arteaga_Resume.pdf",
}

export const COMPANIES = [
    {
        key: "uwm",
        name: "United Wholesale Mortgage (UWM)",
        descriptor: "Large Fintech Company",
        dateRange: "2025 - Present",
        current: true,
    },
    {
        key: "yerbba",
        name: "Yerbba",
        descriptor: "Healthcare Startup",
        dateRange: "2022 - 2024",
        current: false,
    },
]
