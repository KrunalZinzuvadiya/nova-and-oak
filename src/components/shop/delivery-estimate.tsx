"use client";

import { MapPin, PackageCheck, Truck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { formatDate } from "@/lib/format";

type Estimate = { pin: string; from: Date; to: Date; cod: boolean; express: boolean };

/** Mocked PIN-code delivery check — metro zones (first digit) ship faster. */
function estimate(pin: string): Estimate {
  const zone = Number(pin[0]);
  const metro = ["110", "400", "560", "600", "700", "500", "411"].some((p) => pin.startsWith(p));
  const base = metro ? 2 : zone >= 7 ? 5 : 3;
  const day = 86400000;
  const now = Date.now();
  return { pin, from: new Date(now + base * day), to: new Date(now + (base + 2) * day), cod: zone !== 9, express: metro };
}

export function DeliveryEstimate() {
  const [pin, setPin] = useState("");
  const [result, setResult] = useState<Estimate | null>(null);
  const [error, setError] = useState<string | null>(null);

  const check = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[1-8]\d{5}$/.test(pin)) {
      setError("Enter a valid 6-digit PIN code");
      setResult(null);
      return;
    }
    setError(null);
    setResult(estimate(pin));
  };

  return (
    <div className="rounded-lg border p-5">
      <form onSubmit={check} noValidate className="flex items-center gap-3">
        <MapPin className="size-4 shrink-0 text-muted-foreground" aria-hidden />
        <label htmlFor="pin" className="sr-only">
          Delivery PIN code
        </label>
        <input
          id="pin"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={6}
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
          placeholder="Enter PIN code for delivery date"
          className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/80 focus-visible:outline-none"
          aria-invalid={!!error}
          aria-describedby={error ? "pin-error" : undefined}
        />
        <button type="submit" className="text-sm font-semibold underline underline-offset-4 hover:text-accent">
          Check
        </button>
      </form>
      <div aria-live="polite">
        {error ? (
          <p id="pin-error" className="mt-2 text-xs text-danger">
            {error}
          </p>
        ) : null}
        {result ? (
          <ul className="mt-4 space-y-2 border-t pt-4 text-sm">
            <li className="flex items-center gap-2">
              <Truck className="size-4 text-success" aria-hidden />
              Delivery to <strong>{result.pin}</strong> by{" "}
              <strong>
                {formatDate(result.from, { weekday: "short", day: "numeric", month: "short" })} – {formatDate(result.to, { weekday: "short", day: "numeric", month: "short" })}
              </strong>
            </li>
            <li className="flex items-center gap-2 text-muted-foreground">
              <PackageCheck className="size-4" aria-hidden />
              {result.cod ? "Cash on delivery available" : "Prepaid orders only for this area"}
              {result.express ? " · Express shipping available" : ""}
            </li>
          </ul>
        ) : null}
      </div>
    </div>
  );
}
