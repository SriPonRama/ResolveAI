/**
 * PayPal connector module.
 * Exposes the universal PayPalClient interface, mock implementation, real client stub, and factory.
 * Read-only connector operations; writes are strictly executed via the Executor module.
 */

export * from "./types";
export * from "./client";
export * from "./mock-client";
export * from "./real-client";
export * from "./factory";
