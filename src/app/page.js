import invitationConfig from "../../config/invitation.config";
import InvitationExperience from "@/components/InvitationExperience";

export const dynamic = "force-dynamic";

function sanitizeGuestName(raw) {
  if (typeof raw !== "string") return "Bapak/Ibu";
  const cleaned = raw.replace(/[\u0000-\u001F\u007F]/g, "").trim();
  if (!cleaned) return "Bapak/Ibu";
  return cleaned.slice(0, 80);
}

export default async function HomePage({ searchParams }) {
  const resolvedParams = await searchParams;
  const rawTo = Array.isArray(resolvedParams?.to)
    ? resolvedParams.to[0]
    : resolvedParams?.to;

  const initialGuestName = sanitizeGuestName(rawTo);

  return (
    <InvitationExperience
      config={invitationConfig}
      initialGuestName={initialGuestName}
    />
  );
}
