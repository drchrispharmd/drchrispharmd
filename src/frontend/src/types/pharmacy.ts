import type { DeliveryChoice, ExternalBlob } from "@/backend";

export type { DeliveryChoice } from "@/backend";

export interface PatientFormData {
  patientName: string;
  birthdate: string;
  address: string;
  phone: string;
  email: string;
  prescriptions: string[];
  deliveryChoice: DeliveryChoice;
  documentBlobs: ExternalBlob[];
}

export interface TransferFormData extends PatientFormData {
  sourcePharmacyName: string;
  sourcePharmacyLocation: string;
  sourcePharmacyPhone: string;
}

export interface ProfileFormData {
  name: string;
  birthdate: string;
  address: string;
  phone: string;
  email: string;
}

export type AuthMode = "guest" | "logged-in";

export interface AppUser {
  mode: AuthMode;
  profile?: ProfileFormData;
}
