-- Add composite indexes supporting admin invitation listing and RSVP pagination
CREATE INDEX IF NOT EXISTS "invitations_ownerId_createdAt_idx"
  ON "invitations"("ownerId", "createdAt");

CREATE INDEX IF NOT EXISTS "rsvps_invitationId_createdAt_idx"
  ON "rsvps"("invitationId", "createdAt");
