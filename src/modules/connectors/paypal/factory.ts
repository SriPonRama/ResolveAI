import { env } from "@/lib/env";
import type { PayPalClient } from "./client";
import { MockPayPalClient } from "./mock-client";
import { RealPayPalClient } from "./real-client";
import { PayPalConfigurationError } from "./types";

let defaultMockClient: MockPayPalClient | null = null;
let defaultRealClient: RealPayPalClient | null = null;

/**
 * Factory that returns the configured PayPalClient.
 * By default reads PAYPAL_MODE from environment ("mock" | "sandbox").
 * An explicit mode can be passed for test isolation.
 */
export function getPayPalClient(mode?: "mock" | "sandbox"): PayPalClient {
  const selectedMode = mode ?? env.PAYPAL_MODE;

  if (selectedMode === "mock") {
    if (!defaultMockClient) {
      defaultMockClient = new MockPayPalClient();
    }
    return defaultMockClient;
  }

  if (selectedMode === "sandbox") {
    if (!defaultRealClient) {
      defaultRealClient = new RealPayPalClient();
    }
    return defaultRealClient;
  }

  throw new PayPalConfigurationError(
    `Unsupported PAYPAL_MODE: "${String(selectedMode)}". Supported modes are "mock" | "sandbox".`
  );
}

/**
 * Helper to create a fresh isolated client instance (especially for tests).
 */
export function createPayPalClient(mode: "mock" | "sandbox"): PayPalClient {
  if (mode === "mock") {
    return new MockPayPalClient();
  }
  if (mode === "sandbox") {
    return new RealPayPalClient();
  }
  throw new PayPalConfigurationError(
    `Unsupported PAYPAL_MODE: "${String(mode)}". Supported modes are "mock" | "sandbox".`
  );
}

