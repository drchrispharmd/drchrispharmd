import { c as createLucideIcon, u as useAuthState, a as useProfile, j as jsxRuntimeExports, L as Link, C as ClipboardList } from "./index-MW1HCj8n.js";
import { m as motion, T as Truck, P as Phone } from "./proxy-D_8qE4Bw.js";
import { R as RefreshCw } from "./refresh-cw-TcZqgX6o.js";
import { A as ArrowRightLeft } from "./arrow-right-left-OvLhu9ON.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode);
const actions = [
  {
    id: "refill",
    to: "/refill",
    icon: RefreshCw,
    title: "Refill Request",
    description: "Request a refill for your existing prescriptions.",
    bg: "",
    bgStyle: {
      backgroundColor: "rgba(34, 120, 56, 0.675)"
    },
    iconBg: "bg-white/20",
    topPct: "25%"
  },
  {
    id: "transfer",
    to: "/transfer",
    icon: ArrowRightLeft,
    title: "Transfer Request",
    description: "Transfer your prescriptions from another pharmacy.",
    bg: "",
    bgStyle: {
      backgroundColor: "rgba(20, 80, 180, 0.8625)"
    },
    iconBg: "bg-white/20",
    topPct: "37%"
  }
];
function HomePage() {
  const { isLoggedIn, login } = useAuthState();
  const { data: profile } = useProfile();
  (profile == null ? void 0 : profile.name) ? profile.name.split(" ")[0] : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full bg-black", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative w-full aspect-[9/16]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: "/assets/new_app_background-019e8c49-1f74-75c0-89cf-25c632e1f4ca.jpg",
        className: "w-full h-full object-contain",
        alt: ""
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
      !isLoggedIn && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.05 },
          className: "absolute left-4 right-4 rounded-xl px-4 py-3.5 flex items-start gap-3",
          "data-ocid": "home.guest_cta",
          style: {
            top: "13%",
            backgroundColor: "rgba(255,255,255,0.428)",
            backdropFilter: "blur(8px)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "svg",
              {
                className: "w-4 h-4 text-primary",
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor",
                "aria-hidden": "true",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: 2,
                    d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  }
                )
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-display font-bold text-lg leading-tight",
                  style: { color: "white" },
                  children: "Save Your Info"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: "text-base font-body mt-0.5",
                  style: { color: "white" },
                  children: [
                    "Sign in to pre-fill your details on every request.",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    "-OR-",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    "Select green or blue options below to continue as guest."
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: login,
                className: "text-lg font-semibold hover:opacity-80 transition-colors flex-shrink-0 mt-0.5",
                style: { color: "white" },
                "data-ocid": "home.signin_button",
                children: "Sign In"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "home.actions_section", children: actions.map((action, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: -12 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.35, delay: index * 0.08 },
          className: "absolute left-4 right-4",
          style: { top: action.topPct },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: action.to,
              className: "flex items-center gap-4 px-5 py-5 rounded-2xl transition-smooth hover:opacity-90 active:scale-[0.98] shadow-card",
              style: action.bgStyle,
              "data-ocid": `home.${action.id}_button`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `${action.iconBg} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(action.icon, { className: "w-6 h-6 text-white", strokeWidth: 2 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-white text-lg leading-tight", children: action.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-sm font-body mt-0.5 leading-snug", children: action.description })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5 text-white/60 flex-shrink-0" })
              ]
            }
          )
        },
        action.id
      )) }),
      isLoggedIn && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.section,
        {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.2 },
          className: "absolute left-4 right-4",
          style: { top: "8%" },
          "data-ocid": "home.history_section",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/history",
              className: "flex items-center gap-4 bg-white/[0.225] border border-border rounded-2xl px-5 py-4 transition-smooth hover:opacity-90 active:scale-[0.99] shadow-card",
              "data-ocid": "home.history_link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-muted flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-6 h-6 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "View My Requests" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-body mt-0.5", children: "See your past refill and transfer submissions." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5 text-muted-foreground flex-shrink-0" })
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.25 },
          className: "absolute left-4 right-4 border border-border rounded-2xl px-4 py-4 shadow-card space-y-3",
          style: {
            top: "56%",
            backgroundColor: "rgba(255,255,255,0.456)",
            backdropFilter: "blur(8px)"
          },
          "data-ocid": "home.store_info_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "font-display text-base font-bold mb-3",
                style: { color: "rgb(156, 163, 175)" },
                children: "Store Information"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Clock,
                    {
                      className: "w-4 h-4 flex-shrink-0",
                      style: { color: "rgb(156, 163, 175)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-display font-semibold text-sm leading-tight",
                      style: { color: "rgb(156, 163, 175)" },
                      children: "Pharmacy Hours"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "font-body text-sm",
                    style: { color: "rgb(156, 163, 175)" },
                    children: [
                      "9 a.m. – 6 p.m.,",
                      "\n",
                      "Mon – Fri"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Truck,
                    {
                      className: "w-4 h-4 flex-shrink-0",
                      style: { color: "rgb(156, 163, 175)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-display font-semibold text-sm leading-tight",
                      style: { color: "rgb(156, 163, 175)" },
                      children: "Local Delivery"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "font-body text-sm",
                    style: { color: "rgb(156, 163, 175)" },
                    children: [
                      "After 3 p.m.,",
                      "\n",
                      "Mon – Fri"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Clock,
                    {
                      className: "w-4 h-4 flex-shrink-0",
                      style: { color: "rgb(156, 163, 175)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-display font-semibold text-sm leading-tight",
                      style: { color: "rgb(156, 163, 175)" },
                      children: "Front Store Hours"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "font-body text-sm",
                    style: { color: "rgb(156, 163, 175)" },
                    children: [
                      "8 a.m. – 10 p.m.,",
                      "\n",
                      "7 days a week"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Phone,
                    {
                      className: "w-4 h-4 flex-shrink-0",
                      style: { color: "rgb(156, 163, 175)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-display font-semibold text-sm leading-tight",
                      style: { color: "rgb(156, 163, 175)" },
                      children: "Phone"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "tel:8316243819",
                    className: "font-body text-sm font-semibold underline transition-colors",
                    style: { color: "#3B82F6" },
                    "data-ocid": "home.phone_link",
                    children: "831-624-3819"
                  }
                )
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "https://www.youtube.com/watch?v=xvFZjo5PgG0",
          target: "_blank",
          rel: "noopener noreferrer",
          className: "absolute bottom-4 right-4 z-50",
          "data-ocid": "home.pill_logo_link",
          "aria-label": "CDS pill",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/cds_pills-019e8f09-ab38-7338-88c9-9c2001fbc81d.png",
              alt: "CDS pill",
              className: "w-[90px] drop-shadow-md hover:opacity-90 transition-opacity duration-200"
            }
          )
        }
      )
    ] })
  ] });
}
export {
  HomePage
};
