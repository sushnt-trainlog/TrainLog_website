import type { Metadata } from "next";
import LegalPage, { ContactLine } from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete your account",
  description: "How to delete your TrainLog account and everything in it, from the app or without it.",
  alternates: { canonical: "/delete-account" },
};

const SUBJECT = "Delete my TrainLog account";

export default function DeleteAccount() {
  return (
    <LegalPage
      title="Delete your account"
      intro="This is how to delete your TrainLog account and all of its data. TrainLog is a workout log app for Android, made by Sushant Pulipati. You can do it yourself in the app in under a minute, or ask for it here if you no longer have the app."
    >
      <h2>In the app</h2>
      <ol>
        <li>Open TrainLog and go to the <strong>Profile</strong> tab.</li>
        <li>
          Under <strong>Account</strong>, tap <strong>Delete account</strong>.
        </li>
        <li>Confirm it&apos;s you: enter your password, or pick your Google account.</li>
        <li>
          Tap <strong>Delete everything</strong>. You&apos;re signed out, and your account and data are gone.
        </li>
      </ol>

      <h2>Without the app</h2>
      {CONTACT_EMAIL ? (
        <p>
          Email{" "}
          <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(SUBJECT)}`}>{CONTACT_EMAIL}</a> from the
          email address you signed up with, with the subject <strong>{SUBJECT}</strong>. Your account and all its data
          will be deleted within 7 days, and you&apos;ll get a reply when it&apos;s done. If you write from a
          different address, you&apos;ll be asked to confirm the account is yours first.
        </p>
      ) : (
        <p>
          Reinstall TrainLog, sign in, and follow the steps above. You can also send a request with{" "}
          <strong>Profile → Send feedback</strong>.
        </p>
      )}

      <h2>What gets deleted</h2>
      <ul>
        <li>Your account: email address, sign-in and name.</li>
        <li>Your profile: age, sex, height, weight history, target weight, body fat and weekly target.</li>
        <li>Every workout, set, note, custom exercise, saved workout and your training plan.</li>
        <li>Feedback you sent from the app.</li>
      </ul>
      <p>This happens straight away and can&apos;t be undone.</p>

      <h2>What&apos;s kept, and for how long</h2>
      <ul>
        <li>
          <strong>Encrypted database backups</strong> made before the deletion are kept for up to 30 days, then
          deleted. They are never used to restore a deleted account.
        </li>
        <li>
          <strong>Crash reports</strong> in Google Firebase are kept for up to 90 days.
        </li>
        <li>
          <strong>Feedback messages</strong> already delivered to the author by email or chat are deleted within 30
          days.
        </li>
      </ul>

      <h2>Delete only some data</h2>
      <p>
        You don&apos;t have to delete your account to remove data. In the app you can delete any workout from its
        page, remove a single set or exercise, and delete weigh-ins from the Weight screen.
      </p>

      <h2>Questions</h2>
      <ContactLine />
    </LegalPage>
  );
}
