import { createActor } from "@/backend";
import type { SubmissionRecord } from "@/backend";
import { DeliveryChoice, Variant_transfer_refill } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthState } from "@/hooks/useAuthState";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  FileText,
  LogIn,
  MapPin,
  Phone,
  Pill,
  Truck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

function useSubmissionHistory() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<SubmissionRecord[]>({
    queryKey: ["submissionHistory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCallerSubmissionHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(ms));
}

function RequestTypeBadge({ type }: { type: Variant_transfer_refill }) {
  const isTransfer = type === Variant_transfer_refill.transfer;
  return (
    <Badge
      className={`text-sm font-semibold px-3 py-1 rounded-full ${
        isTransfer
          ? "bg-secondary text-secondary-foreground"
          : "bg-primary text-primary-foreground"
      }`}
    >
      {isTransfer ? "Transfer" : "Refill"}
    </Badge>
  );
}

function HistoryItemCard({
  record,
  index,
}: { record: SubmissionRecord; index: number }) {
  const [expanded, setExpanded] = useState(false);

  const data = record.refillData ?? record.transferData?.base;
  const isTransfer = record.requestType === Variant_transfer_refill.transfer;
  const prescriptions = data?.prescriptions ?? [];
  const prescriptionSummary =
    prescriptions.length === 0
      ? "No prescriptions listed"
      : prescriptions.length === 1
        ? prescriptions[0]
        : `${prescriptions[0]} + ${prescriptions.length - 1} more`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className="border border-border rounded-2xl overflow-hidden shadow-card"
      style={{
        backgroundColor: "rgba(255,255,255,0.80)",
        backdropFilter: "blur(8px)",
      }}
      data-ocid={`history.item.${index + 1}`}
    >
      {/* Summary row — always visible */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full text-left px-5 py-4 flex items-start gap-3 hover:bg-muted/30 transition-colors active:bg-muted/50"
        aria-expanded={expanded}
        data-ocid={`history.expand_button.${index + 1}`}
      >
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <RequestTypeBadge type={record.requestType} />
            <Badge
              variant="outline"
              className="text-xs text-emerald-600 border-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-700 px-2.5 py-0.5"
            >
              ✓ Received
            </Badge>
          </div>
          <p className="font-display font-semibold text-foreground text-base leading-tight">
            {data?.patientName ?? "—"}
          </p>
          <p className="text-muted-foreground text-sm font-body truncate">
            <Pill className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />
            {prescriptionSummary}
          </p>
          <p className="text-muted-foreground text-xs font-body flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {formatDate(record.submittedAt)}
          </p>
        </div>
        <div className="flex-shrink-0 mt-1 text-muted-foreground">
          {expanded ? (
            <ChevronUp className="w-5 h-5" />
          ) : (
            <ChevronDown className="w-5 h-5" />
          )}
        </div>
      </button>

      {/* Expanded details */}
      <AnimatePresence initial={false}>
        {expanded && data && (
          <motion.div
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="border-t border-border px-5 py-4 space-y-4 bg-muted/20">
              {/* Patient info */}
              <div>
                <h3 className="font-display font-semibold text-foreground text-sm mb-2">
                  Patient Information
                </h3>
                <div className="space-y-1.5 text-sm font-body text-muted-foreground">
                  <p>
                    <span className="text-foreground font-medium">Name:</span>{" "}
                    {data.patientName}
                  </p>
                  <p>
                    <span className="text-foreground font-medium">
                      Date of Birth:
                    </span>{" "}
                    {data.birthdate}
                  </p>
                  <p>
                    <span className="text-foreground font-medium">Phone:</span>{" "}
                    {data.phone}
                  </p>
                  <p>
                    <span className="text-foreground font-medium">Email:</span>{" "}
                    {data.email}
                  </p>
                  <p className="flex gap-1">
                    <span className="text-foreground font-medium flex-shrink-0">
                      Address:
                    </span>
                    <span className="break-words">{data.address}</span>
                  </p>
                </div>
              </div>

              {/* Prescriptions */}
              <div>
                <h3 className="font-display font-semibold text-foreground text-sm mb-2">
                  Prescriptions / Medications
                </h3>
                {data.prescriptions.length === 0 ? (
                  <p className="text-muted-foreground text-sm font-body">
                    None listed
                  </p>
                ) : (
                  <ul className="space-y-1">
                    {data.prescriptions.map((rx) => (
                      <li
                        key={rx}
                        className="flex items-start gap-2 text-sm font-body"
                      >
                        <Pill className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{rx}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Delivery choice */}
              <div className="flex items-center gap-2 text-sm font-body">
                <Truck className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-foreground font-medium">Delivery:</span>
                <span className="text-muted-foreground capitalize">
                  {data.deliveryChoice === DeliveryChoice.delivery
                    ? "Delivery"
                    : "Pickup"}
                </span>
              </div>

              {/* Uploaded documents */}
              <div className="flex items-center gap-2 text-sm font-body">
                <FileText className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-foreground font-medium">
                  Uploaded Documents:
                </span>
                <span className="text-muted-foreground">
                  {data.documentBlobs.length === 0
                    ? "None"
                    : `${data.documentBlobs.length} file${data.documentBlobs.length !== 1 ? "s" : ""}`}
                </span>
              </div>

              {/* Transfer-specific info */}
              {isTransfer && record.transferData && (
                <div>
                  <h3 className="font-display font-semibold text-foreground text-sm mb-2">
                    Source Pharmacy
                  </h3>
                  <div className="space-y-1.5 text-sm font-body text-muted-foreground">
                    <p className="flex items-center gap-1.5">
                      <Pill className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-foreground font-medium">Name:</span>
                      {record.transferData.sourcePharmacyName}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-foreground font-medium">
                        Location:
                      </span>
                      {record.transferData.sourcePharmacyLocation}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-foreground font-medium">
                        Phone:
                      </span>
                      {record.transferData.sourcePharmacyPhone}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function GuestPrompt() {
  return (
    <div
      className="flex flex-col items-center justify-center gap-5 py-16 text-center"
      data-ocid="history.guest_prompt"
    >
      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
        <LogIn className="w-10 h-10 text-primary" />
      </div>
      <div>
        <h2 className="font-display font-bold text-xl text-foreground">
          Sign in to view your requests
        </h2>
        <p className="text-muted-foreground font-body mt-2 max-w-xs">
          Your submission history is saved to your account. Sign in to see past
          refill and transfer requests.
        </p>
      </div>
      <Link
        to="/login"
        className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-display font-semibold text-base px-8 py-4 rounded-2xl shadow-card hover:opacity-90 active:scale-[0.98] transition-smooth min-h-[56px]"
        data-ocid="history.signin_link"
      >
        <LogIn className="w-5 h-5" />
        Sign In
      </Link>
    </div>
  );
}

function EmptyHistory() {
  return (
    <div
      className="flex flex-col items-center justify-center gap-5 py-16 text-center"
      data-ocid="history.empty_state"
    >
      <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
        <FileText className="w-10 h-10 text-muted-foreground" />
      </div>
      <div>
        <h2 className="font-display font-bold text-xl text-foreground">
          No requests yet
        </h2>
        <p className="text-muted-foreground font-body mt-2 max-w-xs">
          Your refill and transfer requests will appear here after you submit
          them.
        </p>
      </div>
      <Link
        to="/refill"
        className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-display font-semibold text-base px-8 py-4 rounded-2xl shadow-card hover:opacity-90 active:scale-[0.98] transition-smooth min-h-[56px]"
        data-ocid="history.start_refill_link"
      >
        Start a Refill Request
      </Link>
    </div>
  );
}

export function HistoryPage() {
  const { isLoggedIn, isLoading: authLoading } = useAuthState();
  const { data: history, isLoading } = useSubmissionHistory();

  if (authLoading) {
    return (
      <div className="space-y-4 py-4" data-ocid="history.loading_state">
        <Skeleton className="h-8 w-48" />
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-28 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  if (!isLoggedIn) {
    return <GuestPrompt />;
  }

  return (
    <div className="space-y-6" data-ocid="history.page">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <h1 className="font-display text-2xl font-bold text-foreground">
          My Requests
        </h1>
        <p className="text-muted-foreground font-body text-sm mt-1">
          Your past refill and transfer submissions.
        </p>
      </motion.div>

      {isLoading ? (
        <div className="space-y-3" data-ocid="history.loading_state">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-28 w-full rounded-2xl" />
          ))}
        </div>
      ) : !history || history.length === 0 ? (
        <EmptyHistory />
      ) : (
        <div className="space-y-3" data-ocid="history.list">
          {history.map((record, index) => (
            <HistoryItemCard
              key={String(record.id)}
              record={record}
              index={index}
            />
          ))}
        </div>
      )}
    </div>
  );
}
