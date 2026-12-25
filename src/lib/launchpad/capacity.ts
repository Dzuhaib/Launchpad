import { LAUNCHPAD } from "@/data/launchpadData";
import { redis } from "@/lib/redis";

const CAPACITY_KEY = "aivized:lp27:participants";
const MAX_PARTICIPANTS = LAUNCHPAD.maxParticipants;

let memoryReservedSeats = 0;

export interface SeatReservation {
  reserved: boolean;
  remaining: number;
}

function normalizeSeats(count: number) {
  return Math.max(1, Math.floor(count));
}

export async function reserveParticipantSeats(count: number): Promise<SeatReservation> {
  const seats = normalizeSeats(count);

  if (redis) {
    try {
      const total = await redis.incrby(CAPACITY_KEY, seats);
      if (total > MAX_PARTICIPANTS) {
        await redis.decrby(CAPACITY_KEY, seats);
        const current = Number((await redis.get<number>(CAPACITY_KEY)) ?? 0);
        return { reserved: false, remaining: Math.max(0, MAX_PARTICIPANTS - current) };
      }
      return { reserved: true, remaining: MAX_PARTICIPANTS - total };
    } catch (error) {
      console.error("Redis seat reservation failed; using memory fallback:", error instanceof Error ? error.message : error);
    }
  }

  if (memoryReservedSeats + seats > MAX_PARTICIPANTS) {
    return { reserved: false, remaining: Math.max(0, MAX_PARTICIPANTS - memoryReservedSeats) };
  }

  memoryReservedSeats += seats;
  return { reserved: true, remaining: MAX_PARTICIPANTS - memoryReservedSeats };
}

export async function releaseParticipantSeats(count: number): Promise<void> {
  const seats = normalizeSeats(count);

  if (redis) {
    try {
      await redis.decrby(CAPACITY_KEY, seats);
      return;
    } catch (error) {
      console.error("Redis seat release failed:", error instanceof Error ? error.message : error);
    }
  }

  memoryReservedSeats = Math.max(0, memoryReservedSeats - seats);
}
