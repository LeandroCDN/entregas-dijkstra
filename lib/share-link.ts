import {
  compressToEncodedURIComponent,
  decompressFromEncodedURIComponent,
} from "lz-string";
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
    c: boolean;
    m: number | null;
  }[];
  td?: number;
  tt?: number;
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
      c: s.collectPayment,
      m: s.chargeAmount,
    })),
    td: journey.totalDistanceMeters,
    tt: journey.totalDurationSeconds,
  };
  return compressToEncodedURIComponent(JSON.stringify(payload));
}

export function decodeShareData(
  data: string
): { origin: OriginPoint; journey: Journey } | null {
  try {
    const json = decompressFromEncodedURIComponent(data);
    if (!json) return null;
    const payload = JSON.parse(json) as SharePayload;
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
        collectPayment: s.c,
        chargeAmount: s.m,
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
