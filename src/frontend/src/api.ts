import { createActor } from "@/backend";
import type { RefillRequest, TransferRequest, UserProfile } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";

export { createActor };
export type { RefillRequest, TransferRequest, UserProfile };

export function useBackendActor() {
  return useActor(createActor);
}
