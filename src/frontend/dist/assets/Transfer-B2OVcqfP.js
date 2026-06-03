import { b as useNavigate, d as useActor, a as useProfile, r as reactExports, D as DeliveryChoice, j as jsxRuntimeExports, L as Link, e as ue, E as ExternalBlob, f as createActor } from "./index-MW1HCj8n.js";
import { u as useMutation, L as Label, I as Input, T as Trash2, P as Plus, U as Upload, X, B as Button } from "./label-Dinjaw13.js";
import { A as ArrowLeft } from "./arrow-left-Dx6yDCWV.js";
import { A as ArrowRightLeft } from "./arrow-right-left-OvLhu9ON.js";
import "./index-Bj77aahb.js";
function TransferPage() {
  const navigate = useNavigate();
  const { actor } = useActor(createActor);
  const { data: profile } = useProfile();
  const [form, setForm] = reactExports.useState({
    patientName: "",
    birthdate: "",
    address: "",
    phone: "",
    email: "",
    prescriptions: [""],
    deliveryChoice: DeliveryChoice.pickup,
    sourcePharmacyName: "",
    sourcePharmacyLocation: "",
    sourcePharmacyPhone: ""
  });
  const [files, setFiles] = reactExports.useState([]);
  reactExports.useEffect(() => {
    if (profile) {
      setForm((f) => ({
        ...f,
        patientName: profile.name,
        birthdate: profile.birthdate,
        address: profile.address,
        phone: profile.phone,
        email: profile.email
      }));
    }
  }, [profile]);
  const fileInputRef = reactExports.useRef(null);
  const mutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const documentBlobs = [];
      for (const file of files) {
        const bytes = new Uint8Array(await file.arrayBuffer());
        documentBlobs.push(ExternalBlob.fromBytes(bytes));
      }
      const req = {
        base: {
          patientName: form.patientName,
          birthdate: form.birthdate,
          address: form.address,
          phone: form.phone,
          email: form.email,
          prescriptions: form.prescriptions.filter((p) => p.trim() !== ""),
          deliveryChoice: form.deliveryChoice,
          documentBlobs
        },
        sourcePharmacyName: form.sourcePharmacyName,
        sourcePharmacyLocation: form.sourcePharmacyLocation,
        sourcePharmacyPhone: form.sourcePharmacyPhone
      };
      return actor.submitTransferRequest(req);
    },
    onSuccess: () => {
      ue.success("Transfer request submitted!", {
        description: "We'll contact the pharmacy and get your prescriptions transferred."
      });
      navigate({ to: "/" });
    },
    onError: () => {
      ue.error("Submission failed", { description: "Please try again." });
    }
  });
  const updateField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  const updatePrescription = (index, value) => setForm((prev) => ({
    ...prev,
    prescriptions: prev.prescriptions.map(
      (p, i) => i === index ? value : p
    )
  }));
  const addPrescription = () => setForm((prev) => ({
    ...prev,
    prescriptions: [...prev.prescriptions, ""]
  }));
  const removePrescription = (index) => setForm((prev) => ({
    ...prev,
    prescriptions: prev.prescriptions.filter((_, i) => i !== index)
  }));
  const handleFileChange = (e) => {
    if (e.target.files) {
      setFiles((prev) => [...prev, ...Array.from(e.target.files)]);
    }
  };
  const removeFile = (index) => setFiles((prev) => prev.filter((_, i) => i !== index));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "transfer.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/",
          className: "p-2 rounded-lg hover:bg-muted transition-smooth",
          "data-ocid": "transfer.back_link",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-xl font-bold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "w-5 h-5 text-secondary" }),
          "Transfer Request"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Transfer from another pharmacy" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          mutation.mutate();
        },
        className: "space-y-5",
        "data-ocid": "transfer.form",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border border-border rounded-2xl p-5 space-y-4 shadow-card",
              style: {
                backgroundColor: "rgba(255,255,255,0.80)",
                backdropFilter: "blur(8px)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-sm uppercase tracking-wide text-muted-foreground", children: "Patient Information" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "patientName", children: "Full Name" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "patientName",
                      placeholder: "Jane Smith",
                      value: form.patientName,
                      onChange: (e) => updateField("patientName", e.target.value),
                      "data-ocid": "transfer.name_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "birthdate", children: "Date of Birth" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "birthdate",
                      type: "date",
                      value: form.birthdate,
                      onChange: (e) => updateField("birthdate", e.target.value),
                      "data-ocid": "transfer.birthdate_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "address", children: "Home Address" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "address",
                      placeholder: "123 Main St, City, State 12345",
                      value: form.address,
                      onChange: (e) => updateField("address", e.target.value),
                      "data-ocid": "transfer.address_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "phone", children: "Phone Number" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "phone",
                      type: "tel",
                      placeholder: "(555) 000-0000",
                      value: form.phone,
                      onChange: (e) => updateField("phone", e.target.value),
                      "data-ocid": "transfer.phone_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", children: "Email Address" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "email",
                      type: "email",
                      placeholder: "jane@example.com",
                      value: form.email,
                      onChange: (e) => updateField("email", e.target.value),
                      "data-ocid": "transfer.email_input"
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border border-secondary/30 rounded-2xl p-5 space-y-4 shadow-card",
              style: {
                backgroundColor: "rgba(230,255,245,0.80)",
                backdropFilter: "blur(8px)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-sm uppercase tracking-wide text-muted-foreground", children: "Source Pharmacy" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body -mt-2", children: "The pharmacy we should contact to transfer your prescription" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "srcPharmacyName", children: "Pharmacy Name" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "srcPharmacyName",
                      placeholder: "CVS Pharmacy",
                      value: form.sourcePharmacyName,
                      onChange: (e) => updateField("sourcePharmacyName", e.target.value),
                      "data-ocid": "transfer.src_pharmacy_name_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "srcPharmacyLocation", children: "Location / Address" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "srcPharmacyLocation",
                      placeholder: "456 Oak Ave, City, State 67890",
                      value: form.sourcePharmacyLocation,
                      onChange: (e) => updateField("sourcePharmacyLocation", e.target.value),
                      "data-ocid": "transfer.src_pharmacy_location_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "srcPharmacyPhone", children: "Pharmacy Phone" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "srcPharmacyPhone",
                      type: "tel",
                      placeholder: "(555) 000-0000",
                      value: form.sourcePharmacyPhone,
                      onChange: (e) => updateField("sourcePharmacyPhone", e.target.value),
                      "data-ocid": "transfer.src_pharmacy_phone_input"
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border border-border rounded-2xl p-5 space-y-3 shadow-card",
              style: {
                backgroundColor: "rgba(255,255,255,0.80)",
                backdropFilter: "blur(8px)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-sm uppercase tracking-wide text-muted-foreground", children: "Prescriptions to Transfer" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Enter prescription numbers or medication names" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "transfer.prescriptions_list", children: form.prescriptions.map((rx, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      placeholder: `Rx #${index + 1} or medication name`,
                      value: rx,
                      onChange: (e) => updatePrescription(index, e.target.value),
                      "data-ocid": `transfer.prescription_input.${index + 1}`
                    }
                  ),
                  form.prescriptions.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => removePrescription(index),
                      className: "p-2 text-muted-foreground hover:text-destructive transition-colors flex-shrink-0",
                      "aria-label": "Remove prescription",
                      "data-ocid": `transfer.remove_prescription_button.${index + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                    }
                  )
                ] }, `rx-${String(index)}-${rx}`)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: addPrescription,
                    className: "flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 font-body font-medium transition-colors",
                    "data-ocid": "transfer.add_prescription_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                      " Add another prescription"
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border border-border rounded-2xl p-5 space-y-3 shadow-card",
              style: {
                backgroundColor: "rgba(255,255,255,0.80)",
                backdropFilter: "blur(8px)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-sm uppercase tracking-wide text-muted-foreground", children: "Pickup or Delivery" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: [
                  {
                    value: DeliveryChoice.pickup,
                    label: "Pickup",
                    desc: "I'll pick it up"
                  },
                  {
                    value: DeliveryChoice.delivery,
                    label: "Delivery",
                    desc: "Deliver to my address"
                  }
                ].map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setForm((prev) => ({ ...prev, deliveryChoice: opt.value })),
                    className: `rounded-xl border-2 p-3.5 text-left transition-smooth ${form.deliveryChoice === opt.value ? "border-primary bg-primary/5" : "border-border bg-muted/30 hover:bg-muted/60"}`,
                    "data-ocid": `transfer.${opt.value}_radio`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: `font-display font-semibold text-sm ${form.deliveryChoice === opt.value ? "text-primary" : "text-foreground"}`,
                          children: opt.label
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-0.5", children: opt.desc })
                    ]
                  },
                  opt.value
                )) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border border-border rounded-2xl p-5 space-y-3 shadow-card",
              style: {
                backgroundColor: "rgba(255,255,255,0.80)",
                backdropFilter: "blur(8px)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-sm uppercase tracking-wide text-muted-foreground", children: "Documents (Optional)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Upload insurance cards, credit cards, or other documents" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      var _a;
                      return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                    },
                    className: "w-full border-2 border-dashed border-border rounded-xl py-6 flex flex-col items-center gap-2 text-muted-foreground hover:border-primary hover:text-primary transition-smooth",
                    "data-ocid": "transfer.upload_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-6 h-6" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body", children: "Tap to upload documents" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Any file type accepted" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    ref: fileInputRef,
                    type: "file",
                    multiple: true,
                    className: "hidden",
                    onChange: handleFileChange
                  }
                ),
                files.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "transfer.files_list", children: files.map((file, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-2 bg-muted/40 rounded-lg px-3 py-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body text-foreground flex-1 min-w-0 truncate", children: file.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => removeFile(i),
                          "aria-label": "Remove file",
                          className: "p-1 text-muted-foreground hover:text-destructive transition-colors flex-shrink-0",
                          "data-ocid": `transfer.remove_file_button.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" })
                        }
                      )
                    ]
                  },
                  `file-${file.name}-${file.size}`
                )) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              disabled: mutation.isPending,
              className: "w-full h-14 text-base font-display font-bold rounded-2xl",
              "data-ocid": "transfer.submit_button",
              children: mutation.isPending ? "Submitting..." : "Submit Transfer Request"
            }
          )
        ]
      }
    )
  ] });
}
export {
  TransferPage
};
