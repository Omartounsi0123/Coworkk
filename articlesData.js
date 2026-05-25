export const ARTICLES = [
  {
    id: "j1",
    title: "React: Login + Role Based Access (Client/Pro) + Persist session",
    tag: "React",
    date: "2026-04-20",
    place: "Tunis, TN",
    type: "Remote",
    level: "Junior/Mid",
    duration: "Est: 1-2 days",

    employerName: "CoWorkHub Studio",
    exactPrice: 350,
    currency: "DT",
    deadline: "2026-05-05",

    excerpt:
      "Implement a clean login flow, store token/user, protect Pro tabs, and add logout.",
    details:
      "We need a React login page connected to our API (or mock mode). After login, store token + user in localStorage, show role badge, and block Pro pages for client role. Deliverables:\n\n- Working login form with validations\n- Token + user persisted (localStorage)\n- Logout clears storage\n- Role gating: client cannot access worker/employer/expert\n- Clean UI matching dark/amber theme\n\nBonus: small improvements in error messages + loading states.",
    skills: ["React", "LocalStorage", "UI", "Auth"],
  },

  {
    id: "j2",
    title: "PHP API: return token + user payload (standard JSON errors)",
    tag: "PHP",
    date: "2026-04-18",
    place: "Ariana, TN",
    type: "On-site",
    level: "Mid",
    duration: "Est: 4-6 hours",

    employerName: "NorthDev Agency",
    exactPrice: 180,
    currency: "DT",
    deadline: "2026-04-30",

    excerpt:
      "Fix backend login response: include token and stable error format for frontend.",
    details:
      "Update `api.php` so the login endpoint returns:\n\n- Success: { token, user: {id,email,role} }\n- Error: { error: { message } } (and proper HTTP code)\n\nAlso check CORS headers + JSON content-type. If token generation isn’t ready, create a temporary mock token (random string) so the frontend can proceed.",
    skills: ["PHP", "REST API", "JSON", "CORS"],
  },

  {
    id: "j3",
    title: "Frontend: Jobs page improvements (filters + search + tags)",
    tag: "Frontend",
    date: "2026-04-12",
    place: "Remote (Worldwide)",
    type: "Remote",
    level: "Junior",
    duration: "Est: 6-8 hours",

    employerName: "PixelCraft",
    exactPrice: 220,
    currency: "DT",
    deadline: "2026-05-02",

    excerpt:
      "Improve the Jobs UI: better cards, tag filters, and search experience.",
    details:
      "Enhance the Jobs page UX:\n\n- Search input (title + excerpt)\n- Tag filtering (already exists) + ability to reset\n- Better spacing and responsive layout\n- Add small 'Details' modal polish (scroll, close on ESC optional)\n\nNo backend required; local data is fine.",
    skills: ["JavaScript", "React", "UI/UX"],
  },

  {
    id: "j4",
    title: "Full-stack: Booking requests with statuses (approve/decline)",
    tag: "Full-stack",
    date: "2026-03-30",
    place: "Tunis, TN",
    type: "Hybrid",
    level: "Mid/Senior",
    duration: "Est: 2-3 days",

    employerName: "Cowork Tunisia",
    exactPrice: 600,
    currency: "DT",
    deadline: "2026-05-15",

    excerpt:
      "Add booking request flow with status updates for client and Pro dashboard.",
    details:
      "Build a minimal workflow:\n\n- Client creates booking request\n- Pro can approve/decline in dashboard\n- Client sees status updates\n\nPrefer simple schema changes and clean UI. Use existing components/styles. If you propose an API contract, document it.",
    skills: ["React", "PHP", "API Design", "State management"],
  },

  {
    id: "j5",
    title: "UI/UX: Design tokens + reusable components (no Tailwind)",
    tag: "UI/UX",
    date: "2026-02-22",
    place: "Remote (Worldwide)",
    type: "Remote",
    level: "Mid",
    duration: "Est: 1 day",

    employerName: "Studio Amber",
    exactPrice: 300,
    currency: "DT",
    deadline: "2026-04-28",

    excerpt:
      "Improve inputs, buttons, cards, spacing scale and consistency of the dark/amber theme.",
    details:
      "Create a small design system:\n\n- CSS variables: spacing, radius, shadows\n- Improve `card`, `glass`, `pill`, `btn`, `input`\n- Focus states + accessibility basics\n- Keep the same theme direction (dark + amber)\n\nDeliver: updated CSS + minimal component tweaks, no framework dependencies.",
    skills: ["CSS", "Design tokens", "UI Systems"],
  },
];