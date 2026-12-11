// Toggle this flag (or set NEXT_PUBLIC_MAINTENANCE_MODE="true") to enable maintenance mode.
export const MAINTENANCE_MODE = process.env.NEXT_PUBLIC_MAINTENANCE_MODE
  ? process.env.NEXT_PUBLIC_MAINTENANCE_MODE === "true"
  : false;
