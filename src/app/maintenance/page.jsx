import { redirect } from "next/navigation";
import MaintenanceView from "@/components/common/MaintenanceView";
import { MAINTENANCE_MODE } from "@/lib/maintenance";

export const runtime = "edge";

export default function MaintenancePage() {
  if (!MAINTENANCE_MODE) {
    redirect("/");
  }

  return <MaintenanceView />;
}
