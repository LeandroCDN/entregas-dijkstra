import type { Journey, OriginPoint } from "./types";

interface SharePayload {
  o: { a: string; la: number; lo: number };
  v: Journey["vehicle"];
  r: boolean;
  s: {
    i: string;
    a: string;
    la: number;
    lo: number;
    n: string;
    p: boolean;
    d: boolean;
  }[];
  td?: number;
  tt?: number;
}

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = "";
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function fromBase64Url(input: string): string {
  const b64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function encodeShareData(origin: OriginPoint, journey: Journey): string {
  const payload: SharePayload = {
    o: { a: origin.address, la: origin.lat, lo: origin.lng },
    v: journey.vehicle,
    r: journey.returnToOrigin,
    s: journey.stops.map((s) => ({
      i: s.id,
      a: s.address,
      la: s.lat,
      lo: s.lng,
      n: s.notes,
      p: s.priority,
      d: s.delivered,
    })),
    td: journey.totalDistanceMeters,
    tt: journey.totalDurationSeconds,
  };
  return toBase64Url(JSON.stringify(payload));
}

export function decodeShareData(
  data: string
): { origin: OriginPoint; journey: Journey } | null {
  try {
    const payload = JSON.parse(fromBase64Url(data)) as SharePayload;
    const origin: OriginPoint = {
      address: payload.o.a,
      lat: payload.o.la,
      lng: payload.o.lo,
    };
    const journey: Journey = {
      vehicle: payload.v,
      returnToOrigin: payload.r,
      calculated: true,
      totalDistanceMeters: payload.td,
      totalDurationSeconds: payload.tt,
      stops: payload.s.map((s) => ({
        id: s.i,
        address: s.a,
        lat: s.la,
        lng: s.lo,
        notes: s.n,
        priority: s.p,
        delivered: s.d,
      })),
    };
    return { origin, journey };
  } catch {
    return null;
  }
}

export function buildShareUrl(origin: OriginPoint, journey: Journey): string {
  const data = encodeShareData(origin, journey);
  return `${window.location.origin}/reparto?data=${data}`;
}
