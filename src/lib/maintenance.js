// Toggle this flag (or set NEXT_PUBLIC_MAINTENANCE_MODE="false") to restore full site access.
export const MAINTENANCE_MODE = process.env.NEXT_PUBLIC_MAINTENANCE_MODE
  ? process.env.NEXT_PUBLIC_MAINTENANCE_MODE === "true"
  : true;
