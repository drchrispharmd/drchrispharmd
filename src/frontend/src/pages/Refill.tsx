import { createActor } from "@/backend";
import { DeliveryChoice } from "@/backend";
import type { RefillRequest } from "@/backend";
import { ExternalBlob } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthState } from "@/hooks/useAuthState";
import { useProfile } from "@/hooks/useProfile";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Plus, RefreshCw, Trash2, Upload, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export function RefillPage() {
  const navigate = useNavigate();
  const { actor } = useActor(createActor);
  const { data: profile } = useProfile();

  const [form, setForm] = useState({
    patientName: "",
    birthdate: "",
    address: "",
    phone: "",
    email: "",
    prescriptions: [""],
    deliveryChoice: DeliveryChoice.pickup,
  });
  const [files, setFiles] = useState<File[]>([]);

  useEffect(() => {
    if (profile) {
      setForm((f) => ({
        ...f,
        patientName: profile.name,
        birthdate: profile.birthdate,
        address: profile.address,
        phone: profile.phone,
        email: profile.email,
      }));
    }
  }, [profile]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const mutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const documentBlobs: ExternalBlob[] = [];
      for (const file of files) {
        const bytes = new Uint8Array(await file.arrayBuffer());
        documentBlobs.push(ExternalBlob.fromBytes(bytes));
      }
      const req: RefillRequest = {
        patientName: form.patientName,
        birthdate: form.birthdate,
        address: form.address,
        phone: form.phone,
        email: form.email,
        prescriptions: form.prescriptions.filter((p) => p.trim() !== ""),
        deliveryChoice: form.deliveryChoice,
        documentBlobs,
      };
      return actor.submitRefillRequest(req);
    },
    onSuccess: () => {
      toast.success("Refill request submitted!", {
        description: "We'll process your request and have it ready soon.",
      });
      navigate({ to: "/" });
    },
    onError: () => {
      toast.error("Submission failed", { description: "Please try again." });
    },
  });

  const updateField = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const updatePrescription = (index: number, value: string) =>
    setForm((prev) => ({
      ...prev,
      prescriptions: prev.prescriptions.map((p, i) =>
        i === index ? value : p,
      ),
    }));

  const addPrescription = () =>
    setForm((prev) => ({
      ...prev,
      prescriptions: [...prev.prescriptions, ""],
    }));

  const removePrescription = (index: number) =>
    setForm((prev) => ({
      ...prev,
      prescriptions: prev.prescriptions.filter((_, i) => i !== index),
    }));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeFile = (index: number) =>
    setFiles((prev) => prev.filter((_, i) => i !== index));

  return (
    <div className="space-y-6" data-ocid="refill.page">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          to="/"
          className="p-2 rounded-lg hover:bg-muted transition-smooth"
          data-ocid="refill.back_link"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-primary" />
            Refill Request
          </h1>
          <p className="text-xs text-muted-foreground font-body">
            Fill in your details below
          </p>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          mutation.mutate();
        }}
        className="space-y-5"
        data-ocid="refill.form"
      >
        {/* Patient info */}
        <div
          className="border border-border rounded-2xl p-5 space-y-4 shadow-card"
          style={{
            backgroundColor: "rgba(255,255,255,0.80)",
            backdropFilter: "blur(8px)",
          }}
        >
          <h2 className="font-display font-semibold text-foreground text-sm uppercase tracking-wide text-muted-foreground">
            Patient Information
          </h2>

          <div className="space-y-1.5">
            <Label htmlFor="patientName">Full Name</Label>
            <Input
              id="patientName"
              placeholder="Jane Smith"
              value={form.patientName}
              onChange={(e) => updateField("patientName", e.target.value)}
              data-ocid="refill.name_input"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="birthdate">Date of Birth</Label>
            <Input
              id="birthdate"
              type="date"
              value={form.birthdate}
              onChange={(e) => updateField("birthdate", e.target.value)}
              data-ocid="refill.birthdate_input"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="address">Home Address</Label>
            <Input
              id="address"
              placeholder="123 Main St, City, State 12345"
              value={form.address}
              onChange={(e) => updateField("address", e.target.value)}
              data-ocid="refill.address_input"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="(555) 000-0000"
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              data-ocid="refill.phone_input"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="jane@example.com"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              data-ocid="refill.email_input"
            />
          </div>
        </div>

        {/* Prescriptions */}
        <div
          className="border border-border rounded-2xl p-5 space-y-3 shadow-card"
          style={{
            backgroundColor: "rgba(255,255,255,0.80)",
            backdropFilter: "blur(8px)",
          }}
        >
          <h2 className="font-display font-semibold text-foreground text-sm uppercase tracking-wide text-muted-foreground">
            Prescriptions
          </h2>
          <p className="text-xs text-muted-foreground font-body">
            Enter prescription numbers or medication names
          </p>

          <div className="space-y-2" data-ocid="refill.prescriptions_list">
            {form.prescriptions.map((rx, index) => (
              <div key={`rx-${String(index)}-${rx}`} className="flex gap-2">
                <Input
                  placeholder={`Rx #${index + 1} or medication name`}
                  value={rx}
                  onChange={(e) => updatePrescription(index, e.target.value)}
                  data-ocid={`refill.prescription_input.${index + 1}`}
                />
                {form.prescriptions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removePrescription(index)}
                    className="p-2 text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                    aria-label="Remove prescription"
                    data-ocid={`refill.remove_prescription_button.${index + 1}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addPrescription}
            className="flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 font-body font-medium transition-colors"
            data-ocid="refill.add_prescription_button"
          >
            <Plus className="w-4 h-4" />
            Add another prescription
          </button>
        </div>

        {/* Delivery choice */}
        <div
          className="border border-border rounded-2xl p-5 space-y-3 shadow-card"
          style={{
            backgroundColor: "rgba(255,255,255,0.80)",
            backdropFilter: "blur(8px)",
          }}
        >
          <h2 className="font-display font-semibold text-foreground text-sm uppercase tracking-wide text-muted-foreground">
            Pickup or Delivery
          </h2>

          <div className="grid grid-cols-2 gap-3">
            {[
              {
                value: DeliveryChoice.pickup,
                label: "Pickup",
                desc: "I'll pick it up",
              },
              {
                value: DeliveryChoice.delivery,
                label: "Delivery",
                desc: "Deliver to my address",
              },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, deliveryChoice: opt.value }))
                }
                className={`rounded-xl border-2 p-3.5 text-left transition-smooth ${
                  form.deliveryChoice === opt.value
                    ? "border-primary bg-primary/5"
                    : "border-border bg-muted/30 hover:bg-muted/60"
                }`}
                data-ocid={`refill.${opt.value}_radio`}
              >
                <p
                  className={`font-display font-semibold text-sm ${
                    form.deliveryChoice === opt.value
                      ? "text-primary"
                      : "text-foreground"
                  }`}
                >
                  {opt.label}
                </p>
                <p className="text-xs text-muted-foreground font-body mt-0.5">
                  {opt.desc}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Document upload */}
        <div
          className="border border-border rounded-2xl p-5 space-y-3 shadow-card"
          style={{
            backgroundColor: "rgba(255,255,255,0.80)",
            backdropFilter: "blur(8px)",
          }}
        >
          <h2 className="font-display font-semibold text-foreground text-sm uppercase tracking-wide text-muted-foreground">
            Documents (Optional)
          </h2>
          <p className="text-xs text-muted-foreground font-body">
            Upload insurance cards, credit cards, or other documents
          </p>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full border-2 border-dashed border-border rounded-xl py-6 flex flex-col items-center gap-2 text-muted-foreground hover:border-primary hover:text-primary transition-smooth"
            data-ocid="refill.upload_button"
          >
            <Upload className="w-6 h-6" />
            <span className="text-sm font-body">Tap to upload documents</span>
            <span className="text-xs">Any file type accepted</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={handleFileChange}
          />

          {files.length > 0 && (
            <div className="space-y-2" data-ocid="refill.files_list">
              {files.map((file, i) => (
                <div
                  key={`file-${file.name}-${file.size}`}
                  className="flex items-center gap-2 bg-muted/40 rounded-lg px-3 py-2"
                >
                  <span className="text-sm font-body text-foreground flex-1 min-w-0 truncate">
                    {file.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFile(i)}
                    aria-label="Remove file"
                    className="p-1 text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                    data-ocid={`refill.remove_file_button.${i + 1}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <Button
          type="submit"
          disabled={mutation.isPending}
          className="w-full h-14 text-base font-display font-bold rounded-2xl"
          data-ocid="refill.submit_button"
        >
          {mutation.isPending ? "Submitting..." : "Submit Refill Request"}
        </Button>
      </form>
    </div>
  );
}
