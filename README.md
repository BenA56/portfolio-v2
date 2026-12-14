# Portfolio v2

A rebuild of [benarteaga.me](https://benarteaga.me) on Vite + React.

The v1 site (CRA, `~/Portfolio`) remains the live one. This repo is the clean
slate the redesign gets built on — the case study content and images are carried
over so the writing is already real while the design direction is explored.

## Running locally

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # production build to dist/
npm run preview # serve the production build
```

## Layout

```
src/
├── data/
│   ├── caseStudies.js   # all 4 case studies: mission, role, sections, images
│   └── profile.js       # identity, contact details, companies
├── components/
│   ├── Nav.jsx           CaseStudyCard.jsx
│   ├── Section.jsx       ContactBar.jsx
│   └── ScrollToTop.jsx
├── pages/
│   ├── Home.jsx          CaseStudy.jsx
│   ├── About.jsx         NotFound.jsx
└── styles/
    ├── tokens.css       # color / spacing / type tokens — swap these first
    └── global.css
```

## Case studies

| Case study | Company | Route |
| --- | --- | --- |
| Running AUS | United Wholesale Mortgage | `/work/running-aus` |
| The Yerbba Report | Yerbba | `/work/yerbba-report` |
| AI Manual Review | Yerbba | `/work/ai-manual-review` |
| EHR Signup | Yerbba | `/work/ehr-signup` |

Content is data-driven — adding or reordering a case study means editing
`src/data/caseStudies.js`, not the page components.

## Notes

- Images live in `public/` and were copied from the v1 portfolio. The `playbook/`
  assets (89 MB) were left behind to keep the repo lean; pull them over if the
  Playbook section comes along.
- `styles/tokens.css` is the intended first stop for a visual redesign — the
  components consume tokens rather than hard-coded values.
