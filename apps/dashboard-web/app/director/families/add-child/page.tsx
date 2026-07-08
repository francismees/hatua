import Link from "next/link";
import { addChildAction } from "../../actions";
import { FormField, SelectField } from "../../../../components/form-field";
import { getClassOptionsAsync } from "../../../../lib/director-data";

export default async function AddChildPage() {
  const classOptions = await getClassOptionsAsync();

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div>
        <Link href="/director/families" className="text-[13px] font-semibold text-[#1E3C72]">
          Back to children and families
        </Link>
        <h2 className="mt-4 text-[19px] font-semibold text-[#14233D]">Add a child</h2>
        <p className="mt-2 leading-7 text-[#4B5F7A]">
          Add the child, assign their class, and enter one parent contact. Hatua will create the family trial state and prepare a parent invitation.
        </p>
      </div>

      <form action={addChildAction} className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-4 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Child name" name="childName" placeholder="Leo Mwangi" />
          <FormField label="Date of birth" name="dateOfBirth" type="date" />
          <div className="sm:col-span-2">
            <SelectField
              label="Class"
              name="classId"
              helper="The class determines the teacher team and parent Feed source."
              options={classOptions}
            />
          </div>
          <FormField label="Parent name" name="parentName" placeholder="Sarah Mwangi" />
          <FormField
            label="Parent phone"
            name="parentPhone"
            type="tel"
            placeholder="+255712000001"
            helper="Used for WhatsApp invitation and parent notifications."
          />
        </div>

        <div className="mt-6 rounded-[var(--dashboard-control-radius)] bg-[#EEF5F8] p-4 text-[13px] leading-6 text-[#1E3C72]">
          <strong>No payment during setup:</strong> parents get 15 days of full access before Hatua asks for subscription payment.
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Link href="/director/families" className="hatua-focus rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-4 py-2 text-center text-[13px] font-semibold text-[#4B5F7A]">
            Cancel
          </Link>
          <button className="hatua-focus rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#2D7691]">
            Add child and prepare invite
          </button>
        </div>
      </form>
    </div>
  );
}
