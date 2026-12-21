import type { Metadata } from "next";
import Invitation from "@/components/Invitation";
import { parseGuestName } from "@/lib/config";

// Personalised invitation: /Mr.%20Tharindu or /Mr-Tharindu
type Props = { params: { guest: string } };

export function generateMetadata({ params }: Props): Metadata {
  const guest = parseGuestName(params.guest);
  return {
    title: guest
      ? `${guest}, you are invited | Dinushi & Tharindu`
      : undefined,
  };
}

export default function GuestPage({ params }: Props) {
  return <Invitation guest={parseGuestName(params.guest)} />;
}
