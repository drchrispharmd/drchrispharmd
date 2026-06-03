import { useAuthState } from "@/hooks/useAuthState";
import { useProfile } from "@/hooks/useProfile";
import { Link } from "@tanstack/react-router";
import {
  ArrowRightLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  Phone,
  RefreshCw,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import type * as React from "react";

const actions = [
  {
    id: "refill",
    to: "/refill" as const,
    icon: RefreshCw,
    title: "Refill Request",
    description: "Request a refill for your existing prescriptions.",
    bg: "",
    bgStyle: {
      backgroundColor: "rgba(34, 120, 56, 0.675)",
    } as React.CSSProperties,
    iconBg: "bg-white/20",
    topPct: "25%",
  },
  {
    id: "transfer",
    to: "/transfer" as const,
    icon: ArrowRightLeft,
    title: "Transfer Request",
    description: "Transfer your prescriptions from another pharmacy.",
    bg: "",
    bgStyle: {
      backgroundColor: "rgba(20, 80, 180, 0.8625)",
    } as React.CSSProperties,
    iconBg: "bg-white/20",
    topPct: "37%",
  },
];

export function HomePage() {
  const { isLoggedIn, login } = useAuthState();
  const { data: profile } = useProfile();

  const _firstName = profile?.name ? profile.name.split(" ")[0] : null;

  return (
    <div className="relative w-full bg-black">
      {/* Background image + cards in a single relative container so absolute children are positioned relative to the image */}
      <div className="relative w-full aspect-[9/16]">
        <img
          src="/assets/new_app_background-019e8c49-1f74-75c0-89cf-25c632e1f4ca.jpg"
          className="w-full h-full object-contain"
          alt=""
        />
      </div>

      {/* Cards overlay — absolute over the background image container */}
      <div className="absolute inset-0">
        {/* Card 1: Save Your Info — top 8% */}
        {!isLoggedIn && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="absolute left-4 right-4 rounded-xl px-4 py-3.5 flex items-start gap-3"
            data-ocid="home.guest_cta"
            style={{
              top: "13%",
              backgroundColor: "rgba(255,255,255,0.428)",
              backdropFilter: "blur(8px)",
            }}
          >
            <div className="mt-0.5 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <svg
                className="w-4 h-4 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p
                className="font-display font-bold text-lg leading-tight"
                style={{ color: "white" }}
              >
                Save Your Info
              </p>
              <p
                className="text-base font-body mt-0.5"
                style={{ color: "white" }}
              >
                Sign in to pre-fill your details on every request.
                <br />
                -OR-
                <br />
                Select green or blue options below to continue as guest.
              </p>
            </div>
            <button
              type="button"
              onClick={login}
              className="text-lg font-semibold hover:opacity-80 transition-colors flex-shrink-0 mt-0.5"
              style={{ color: "white" }}
              data-ocid="home.signin_button"
            >
              Sign In
            </button>
          </motion.div>
        )}

        {/* Cards 2 & 3: Refill Request (18%) and Transfer Request (30%) */}
        <section data-ocid="home.actions_section">
          {actions.map((action, index) => (
            <motion.div
              key={action.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="absolute left-4 right-4"
              style={{ top: action.topPct }}
            >
              <Link
                to={action.to}
                className="flex items-center gap-4 px-5 py-5 rounded-2xl transition-smooth hover:opacity-90 active:scale-[0.98] shadow-card"
                style={action.bgStyle}
                data-ocid={`home.${action.id}_button`}
              >
                <div
                  className={`${action.iconBg} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}
                >
                  <action.icon className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-bold text-white text-lg leading-tight">
                    {action.title}
                  </p>
                  <p className="text-white text-sm font-body mt-0.5 leading-snug">
                    {action.description}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-white/60 flex-shrink-0" />
              </Link>
            </motion.div>
          ))}
        </section>

        {/* My Requests link — logged-in only */}
        {isLoggedIn && (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="absolute left-4 right-4"
            style={{ top: "8%" }}
            data-ocid="home.history_section"
          >
            <Link
              to="/history"
              className="flex items-center gap-4 bg-white/[0.225] border border-border rounded-2xl px-5 py-4 transition-smooth hover:opacity-90 active:scale-[0.99] shadow-card"
              data-ocid="home.history_link"
            >
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                <ClipboardList className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display font-semibold text-foreground">
                  View My Requests
                </p>
                <p className="text-muted-foreground text-sm font-body mt-0.5">
                  See your past refill and transfer submissions.
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            </Link>
          </motion.section>
        )}

        {/* Card 4: Store Information — top 52% */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="absolute left-4 right-4 border border-border rounded-2xl px-4 py-4 shadow-card space-y-3"
          style={{
            top: "56%",
            backgroundColor: "rgba(255,255,255,0.456)",
            backdropFilter: "blur(8px)",
          }}
          data-ocid="home.store_info_section"
        >
          <h2
            className="font-display text-base font-bold mb-3"
            style={{ color: "rgb(156, 163, 175)" }}
          >
            Store Information
          </h2>

          {/* 2x2 grid: top-left=Pharmacy Hours, top-right=Local Delivery, bottom-left=Front Store Hours, bottom-right=Phone */}
          <div className="grid grid-cols-2 gap-3">
            {/* top-left: Pharmacy Hours */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5">
                <Clock
                  className="w-4 h-4 flex-shrink-0"
                  style={{ color: "rgb(156, 163, 175)" }}
                />
                <p
                  className="font-display font-semibold text-sm leading-tight"
                  style={{ color: "rgb(156, 163, 175)" }}
                >
                  Pharmacy Hours
                </p>
              </div>
              <p
                className="font-body text-sm"
                style={{ color: "rgb(156, 163, 175)" }}
              >
                9 a.m. – 6 p.m.,{"\n"}Mon – Fri
              </p>
            </div>

            {/* top-right: Local Delivery */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5">
                <Truck
                  className="w-4 h-4 flex-shrink-0"
                  style={{ color: "rgb(156, 163, 175)" }}
                />
                <p
                  className="font-display font-semibold text-sm leading-tight"
                  style={{ color: "rgb(156, 163, 175)" }}
                >
                  Local Delivery
                </p>
              </div>
              <p
                className="font-body text-sm"
                style={{ color: "rgb(156, 163, 175)" }}
              >
                After 3 p.m.,{"\n"}Mon – Fri
              </p>
            </div>

            {/* bottom-left: Front Store Hours */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5">
                <Clock
                  className="w-4 h-4 flex-shrink-0"
                  style={{ color: "rgb(156, 163, 175)" }}
                />
                <p
                  className="font-display font-semibold text-sm leading-tight"
                  style={{ color: "rgb(156, 163, 175)" }}
                >
                  Front Store Hours
                </p>
              </div>
              <p
                className="font-body text-sm"
                style={{ color: "rgb(156, 163, 175)" }}
              >
                8 a.m. – 10 p.m.,{"\n"}7 days a week
              </p>
            </div>

            {/* bottom-right: Phone */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5">
                <Phone
                  className="w-4 h-4 flex-shrink-0"
                  style={{ color: "rgb(156, 163, 175)" }}
                />
                <p
                  className="font-display font-semibold text-sm leading-tight"
                  style={{ color: "rgb(156, 163, 175)" }}
                >
                  Phone
                </p>
              </div>
              <a
                href="tel:8316243819"
                className="font-body text-sm font-semibold underline transition-colors"
                style={{ color: "#3B82F6" }}
                data-ocid="home.phone_link"
              >
                831-624-3819
              </a>
            </div>
          </div>
        </motion.section>

        {/* CDS pill logo — pinned to bottom-right of background image */}
        <a
          href="https://www.youtube.com/watch?v=xvFZjo5PgG0"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 right-4 z-50"
          data-ocid="home.pill_logo_link"
          aria-label="CDS pill"
        >
          <img
            src="/assets/cds_pills-019e8f09-ab38-7338-88c9-9c2001fbc81d.png"
            alt="CDS pill"
            className="w-[90px] drop-shadow-md hover:opacity-90 transition-opacity duration-200"
          />
        </a>
      </div>
    </div>
  );
}
