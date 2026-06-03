import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface RequestBase {
    deliveryChoice: DeliveryChoice;
    birthdate: string;
    documentBlobs: Array<ExternalBlob>;
    email: string;
    address: string;
    patientName: string;
    phone: string;
    prescriptions: Array<string>;
}
export interface SubmissionRecord {
    id: bigint;
    status: Variant_received;
    transferData?: TransferRequest;
    refillData?: RefillRequest;
    submittedAt: bigint;
    requestType: Variant_transfer_refill;
}
export interface RefillRequest {
    deliveryChoice: DeliveryChoice;
    birthdate: string;
    documentBlobs: Array<ExternalBlob>;
    email: string;
    address: string;
    patientName: string;
    phone: string;
    prescriptions: Array<string>;
}
export interface TransferRequest {
    base: RequestBase;
    sourcePharmacyLocation: string;
    sourcePharmacyPhone: string;
    sourcePharmacyName: string;
}
export interface UserProfile {
    birthdate: string;
    name: string;
    email: string;
    address: string;
    phone: string;
}
export enum DeliveryChoice {
    pickup = "pickup",
    delivery = "delivery"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_received {
    received = "received"
}
export enum Variant_transfer_refill {
    transfer = "transfer",
    refill = "refill"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerSubmissionHistory(): Promise<Array<SubmissionRecord>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitRefillRequest(req: RefillRequest): Promise<void>;
    submitTransferRequest(req: TransferRequest): Promise<void>;
}
