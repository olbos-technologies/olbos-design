import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PolicyPage } from "@/components/marketing/siamsil/policy-page";
import { brand, SIAMSIL_EMAIL } from "@/lib/brand";

export const metadata: Metadata = { title: "Privacy policy" };

// Every statement here describes what the code does today. Change this page in the same pull request
// as any change to what is stored, logged or sent to another company. The owner approves the wording.
export default function PrivacyPage() {
  if (!brand.policies) notFound();
  const email = <a href={`mailto:${SIAMSIL_EMAIL}`}>{SIAMSIL_EMAIL}</a>;

  return (
    <PolicyPage
      title="Privacy policy"
      intro="What Siamsil Invite keeps about hosts and guests, who can see it, and how to have it removed."
    >
      <p>
        Siamsil Invite is run by Siamsil Technologies (“Siamsil”, “we”). We do not sell personal
        information, show advertisements or use visitor-tracking tools.
      </p>
      <h2>If you host an event</h2>
      <ul>
        <li>Your name, email address and password. The password is stored scrambled, so we cannot read it.</li>
        <li>Your sign-in sessions, including the internet (IP) address and browser used.</li>
        <li>Your events: names, date, place, wording, schedule, contact details and photos.</li>
        <li>Your guest list: names and any email addresses and phone numbers you add.</li>
      </ul>
      <p>Add only guests who would expect you to have their details.</p>
      <h2>If you are a guest</h2>
      <p>When you reply, we store your name and answer, and anything else you choose to give: email address, number of extra guests, meal and food needs, transport and hotel needs, and your message. If you are checked in at the event, we store the time.</p>
      <p>The host sees your reply. To change or remove it, ask the host or write to us.</p>
      <h2>Who can open an invitation</h2>
      <p>Anyone with the link can open a published invitation, unless the host sets a password. Search engines are asked not to list invitations that are not public. Photos have their own web addresses, and anyone who has a photo’s address can open it, even when the invitation has a password.</p>
      <h2>Cookies and counts</h2>
      <p>We use cookies to keep hosts signed in and to remember that a guest entered the right password. Your browser also remembers that you opened an invitation. We count how often an invitation is opened, without storing who opened it. We briefly use internet addresses to limit repeated requests.</p>
      <h2>Other companies</h2>
      <ul>
        <li>Hosting and storage companies keep the website, its data and photos for us.</li>
        <li>An email company, Resend, delivers password reset emails, reply confirmations and messages sent through our contact form.</li>
        <li>An invitation with an address shows a Google map. Google then receives your internet address and the place shown.</li>
        <li>If a host signs in with Google, Google shares their name, email address and picture with us.</li>
      </ul>
      <h2>Keeping and removing information</h2>
      <p>We keep an event until its host deletes it. Deleting it removes the invitation, guest list, replies and photos. A photo taken out of an invitation is deleted when the host saves the change. Backup copies, and copies saved by a browser, can last a little longer.</p>
      <p>To see, correct or remove your information, or to close your account, email {email}.</p>
      <h2>Children</h2>
      <p>Accounts are for people aged 18 or over. A parent or guardian should reply for a child.</p>
      <h2>Changes</h2>
      <p>If this policy changes, we will update this page and its date.</p>
    </PolicyPage>
  );
}
