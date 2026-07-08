import { ShieldAlert, ShieldCheck, UserCheck } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { SafeguardingBoard } from "../../../components/live/safeguarding-board";
import { directorSafeguarding } from "../../../lib/operations-data";
import {
  getSafeguardingThreads,
  getIncidentDetail,
  getPickupAudit,
  getAlertThresholds
} from "@hatua/demo-data";

export default function DirectorSafeguardingPage() {
  const threads = getSafeguardingThreads();
  const incident = getIncidentDetail();
  const pickups = getPickupAudit();
  const thresholds = getAlertThresholds();

  return (
    <div className="space-y-4">
      <div className="rounded-[var(--dashboard-card-radius)] border border-[#3B93B0]/20 bg-[#EEF5F8] p-4 text-[13px] text-[#1E3C72]">
        Director oversight for safeguarding. You can read every thread but never reply. Sensitive items stay outside the parent Feed.
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Message threads" value={threads.length} detail="Parent and teacher direct messages" icon={ShieldAlert} />
        <MetricCard label="Acknowledgements" value={directorSafeguarding.metrics.pendingAcknowledgements} detail="Pending parent acknowledgement" icon={ShieldCheck} />
        <MetricCard label="Pickup alerts" value={directorSafeguarding.metrics.pickupAlerts} detail="Active verification requests" icon={UserCheck} />
      </div>
      <SafeguardingBoard threads={threads} incident={incident} pickups={pickups} thresholds={thresholds} />
    </div>
  );
}
