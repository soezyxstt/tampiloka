CREATE INDEX IF NOT EXISTS "forms_owner_status_updated_idx" ON "forms" USING btree ("owner_id","status","updated_at");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "submissions_form_status_idx" ON "submissions" USING btree ("form_id","status");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "assets_form_state_idx" ON "assets" USING btree ("form_id","state");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "submission_files_submission_idx" ON "submission_files" USING btree ("submission_id");
