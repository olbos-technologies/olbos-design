import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PolicyPage } from "@/components/marketing/siamsil/policy-page";
import { brand, SIAMSIL_EMAIL } from "@/lib/brand";

export const metadata: Metadata = { title: "Terms of service" };

export default function TermsPage() {
  if (!brand.policies) notFound();

  return (
    <PolicyPage title="Terms of service" intro="The rules for making and sharing invitations with Siamsil Invite.">
      <p>By using Siamsil Invite, run by Siamsil Technologies, you agree to these terms.</p>
      <h2>Your account</h2>
      <p>You must be 18 or over to have an account. Keep your password private. You are responsible for what is done with your account.</p>
      <h2>Your invitations</h2>
      <p>Your words and photos stay yours. You allow us to store and show them so your invitation works. Use only words and photos you have the right to use.</p>
      <p>Check names, dates, times and addresses before you share. Changes appear on the same link, but we do not tell guests about them.</p>
      <h2>Your guests</h2>
      <p>Use guest details only for your event. Do not use Siamsil Invite to send unwanted messages.</p>
      <h2>What is not allowed</h2>
      <ul>
        <li>Anything illegal, hateful, threatening or misleading</li>
        <li>Pretending to be someone else or inventing an event to deceive people</li>
        <li>Trying to break the service or see other people’s information</li>
      </ul>
      <p>We may remove content or close an account that breaks these rules.</p>
      <h2>The service</h2>
      <p>We work to keep invitations available but cannot promise the service will never stop or have mistakes. Keep your own copy of your guest list and important details.</p>
      <h2>Privacy and questions</h2>
      <p>Our <Link href="/privacy">privacy policy</Link> explains what we keep. Questions? Email <a href={`mailto:${SIAMSIL_EMAIL}`}>{SIAMSIL_EMAIL}</a>.</p>
    </PolicyPage>
  );
}
