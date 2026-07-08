import Link from "next/link";
import { MessageCircle, ShieldCheck, UserRoundPlus, Users } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { StatusBadge } from "../../../components/status-badge";
import { BulkEnrol } from "../../../components/live/bulk-enrol";
import { getDirectorFamilies } from "../../../lib/director-data";
import { resendParentInvitationAction } from "../actions";

export default async function DirectorFamiliesPage() {
  const families = await getDirectorFamilies();
  const pendingInvites = families.filter((family) => family.parentInviteStatus === "pending").length;
  const acceptedInvites = families.filter((family) => family.parentInviteStatus === "accepted").length;
  const activeSubscriptions = families.filter((family) => family.subscriptionStatus === "active").length;

  return (
    <div className="space-y-4">
      <div className="rounded-[var(--dashboard-card-radius)] border border-[#3B93B0]/20 bg-[#EEF5F8] p-4 text-[13px] text-[#1E3C72]">
        <strong>School-side boundary:</strong> directors can view family context needed for school operations, parent activation, and safeguarding. Guardian permissions and Hatua subscription changes remain parent-controlled or Hatua-internal only.
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Children" value={families.length} detail="Loaded into pilot classes" icon={Users} />
        <MetricCard label="Accepted invites" value={acceptedInvites} detail="Parents connected to Hatua" icon={MessageCircle} />
        <MetricCard label="Pending invites" value={pendingInvites} detail="Need resend or school follow-up" icon={UserRoundPlus} />
        <MetricCard label="Active paid" value={activeSubscriptions} detail="Hatua subscription active" icon={ShieldCheck} />
      </div>

      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-[#D9E4EA] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-[#14233D]">Children and parent invitations</h2>
            <p className="mt-1 text-[13px] text-[#4B5F7A]">
              Parent activation is the final setup step before the school can validate the Feed and 30-day trial loop.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <BulkEnrol />
            <Link href="/director/families/add-child" className="hatua-focus rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-4 py-2 text-center text-[13px] font-semibold text-white transition hover:bg-[#2D7691]">
              Add child
            </Link>
          </div>
        </div>
        <div className="divide-y divide-[#D9E4EA]">
          {families.map((family) => (
            <article key={family.childId} className="grid gap-4 p-4 xl:grid-cols-[1fr_1fr_1fr_0.8fr] xl:items-center">
              <div>
                <h3 className="font-semibold text-[#14233D]">{family.childName}</h3>
                <p className="mt-1 text-[13px] text-[#4B5F7A]">{family.className}</p>
                <p className="mt-3 text-[11.5px] text-[#4B5F7A]">Family ID: {family.familyId.slice(0, 8)}...</p>
              </div>

              <div>
                <div className="text-[13px] font-semibold text-[#14233D]">Guardians</div>
                <p className="mt-1 text-[13px] text-[#4B5F7A]">
                  {family.guardians.length > 0 ? family.guardians.join(", ") : "No guardian connected yet"}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <StatusBadge tone={family.parentInviteStatus === "accepted" ? "success" : "warning"}>
                  {family.parentInviteStatus === "accepted" ? "Invite accepted" : "Invite pending"}
                </StatusBadge>
                <StatusBadge tone={family.subscriptionStatus === "active" ? "success" : family.subscriptionStatus === "trial" ? "info" : "neutral"}>
                  {family.subscriptionStatus === "active"
                    ? "Subscription active"
                    : family.subscriptionStatus === "trial"
                      ? "30-day trial"
                      : "Payment pending"}
                </StatusBadge>
              </div>

              <div className="rounded-[var(--dashboard-control-radius)] bg-[#F8FAFC] p-4">
                <div className="text-[13px] text-[#4B5F7A]">Content today</div>
                <div className="mt-1 text-[19px] font-semibold text-[#1E3C72]">{family.contentToday}</div>
                {family.inviteCode ? (
                  <form action={resendParentInvitationAction} className="mt-3">
                    <input type="hidden" name="inviteCode" value={family.inviteCode} />
                    <div className="rounded-[var(--dashboard-control-radius)] bg-[#F7DBBC] px-3 py-2 text-[13px] font-semibold text-[#1E3C72]">
                      Invite code {family.inviteCode}
                    </div>
                    <button className="hatua-focus mt-3 w-full rounded-[var(--dashboard-control-radius)] border border-[#1E3C72] px-3 py-2 text-[13px] font-semibold text-[#1E3C72]">
                      Resend invitation
                    </button>
                  </form>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
