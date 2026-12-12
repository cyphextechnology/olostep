"use client";
import { useActionState } from "react";
import { inviteMember } from "./actions";
import { Button } from "./ui/button";
export default function InviteMember() {
  const [result, action, pending] = useActionState(inviteMember, null);
  return (
    <form action={action} className="researchOptions">
      <strong>Invite a teammate</strong>
      <p>
        Members can access all leads and use research credits. Only the owner
        can create invitations.
      </p>
      <Button className="mt-3" disabled={pending}>
        {pending ? "Creating…" : "Create invitation"}
      </Button>
      {result?.code && (
        <div role="status">
          <p>
            Share this code privately. It works once at /signup and expires in
            24 hours.
          </p>
          <input
            aria-label="Invitation code"
            readOnly
            value={result.code}
            onFocus={(e) => e.target.select()}
          />
        </div>
      )}
      {result?.error && <p role="alert">{result.error}</p>}
    </form>
  );
}
