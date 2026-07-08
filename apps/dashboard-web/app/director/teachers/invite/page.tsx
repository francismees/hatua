import Link from "next/link";
import { inviteTeacherAction } from "../../actions";
import { FormField, SelectField } from "../../../../components/form-field";
import { getClassOptionsAsync } from "../../../../lib/director-data";

export default async function InviteTeacherPage() {
  const classOptions = await getClassOptionsAsync();

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div>
        <Link href="/director/teachers" className="text-[13px] font-semibold text-[#1E3C72]">
          Back to teachers
        </Link>
        <h2 className="mt-4 text-[19px] font-semibold text-[#14233D]">Invite a teacher</h2>
        <p className="mt-2 leading-7 text-[#4B5F7A]">
          Teachers receive an invitation at their school email. Once they verify, they can use the teacher mobile app and web dashboard for their assigned class.
        </p>
      </div>

      <form action={inviteTeacherAction} className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-4 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="First name" name="firstName" placeholder="Sarah" />
          <FormField label="Last name" name="lastName" placeholder="Komba" />
          <FormField
            label="School email"
            name="email"
            type="email"
            placeholder="teacher@school.test"
            helper="This is where Hatua sends OTP sign-in codes."
          />
          <SelectField
            label="Role"
            name="role"
            options={[
              { label: "Lead Teacher", value: "lead_teacher" },
              { label: "Assistant Teacher", value: "assistant_teacher" },
              { label: "Admin / Gate Staff", value: "admin" }
            ]}
          />
          <div className="sm:col-span-2">
            <SelectField
              label="Class assignment"
              name="classId"
              helper="Class assignment controls which children and content the teacher can access."
              options={classOptions}
            />
          </div>
        </div>

        <div className="mt-6 rounded-[var(--dashboard-control-radius)] bg-[#EEF5F8] p-4 text-[13px] leading-6 text-[#1E3C72]">
          <strong>Why this matters:</strong> teacher activation is the launch dependency that unlocks parent value. No teachers means no classroom content.
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Link href="/director/teachers" className="hatua-focus rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-4 py-2 text-center text-[13px] font-semibold text-[#4B5F7A]">
            Cancel
          </Link>
          <button className="hatua-focus rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#2D7691]">
            Send invitation
          </button>
        </div>
      </form>
    </div>
  );
}
