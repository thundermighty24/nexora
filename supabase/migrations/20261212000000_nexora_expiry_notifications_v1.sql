-- NEXORA: database-driven in-app expiry reminders
-- Queue 30-day, 7-day and 1-day reminders when a licence/document is created or its expiry changes.
-- A scheduled processor moves due queue items into the recipient's in-app notification log.

create or replace function private.queue_nexora_expiry_reminders()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_label text;
  v_days integer;
  v_event_prefix text;
begin
  if tg_table_name = 'licenses' then
    v_label := new.product_name;
  else
    v_label := new.document_name;
  end if;

  v_event_prefix := tg_table_name || ':' || new.id::text || ':';

  update public.notification_queue
     set status = 'cancelled'
   where event_key like v_event_prefix || '%'
     and status = 'pending';

  if new.expiry_date is not null then
    foreach v_days in array array[30,7,1] loop
      if new.expiry_date - v_days >= current_date then
        insert into public.notification_queue
          (organization_id, recipient_user_id, event_key, title, body, scheduled_for, status)
        values
          (new.organization_id, new.created_by,
           v_event_prefix || v_days::text,
           case when v_days = 1 then 'Expiry tomorrow' else 'Expiry reminder' end,
           v_label || ' is due to expire on ' || new.expiry_date::text || '.',
           (((new.expiry_date - v_days)::timestamp + time '09:00') at time zone 'UTC'),
           'pending')
        on conflict (recipient_user_id, event_key) do update
          set organization_id = excluded.organization_id,
              title = excluded.title,
              body = excluded.body,
              scheduled_for = excluded.scheduled_for,
              status = 'pending';
      end if;
    end loop;
  end if;
  return new;
end;
$$;

drop trigger if exists licenses_queue_nexora_expiry on public.licenses;
create trigger licenses_queue_nexora_expiry
after insert or update of expiry_date, product_name, created_by, organization_id
on public.licenses
for each row execute function private.queue_nexora_expiry_reminders();

drop trigger if exists documents_queue_nexora_expiry on public.expiry_documents;
create trigger documents_queue_nexora_expiry
after insert or update of expiry_date, document_name, created_by, organization_id
on public.expiry_documents
for each row execute function private.queue_nexora_expiry_reminders();

create or replace function private.process_nexora_notifications()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_item record;
  v_count integer := 0;
begin
  for v_item in
    select q.id, q.organization_id, q.recipient_user_id, q.title, q.body
      from public.notification_queue q
     where q.status = 'pending'
       and q.scheduled_for <= now()
     order by q.scheduled_for
     for update skip locked
     limit 100
  loop
    insert into public.notification_logs
      (organization_id, recipient_user_id, channel, title, body, sent_at)
    values
      (v_item.organization_id, v_item.recipient_user_id, 'in_app',
       v_item.title, v_item.body, now());

    update public.notification_queue
       set status = 'sent', attempts = attempts + 1, last_error = null
     where id = v_item.id;

    v_count := v_count + 1;
  end loop;
  return v_count;
end;
$$;

revoke all on function private.queue_nexora_expiry_reminders() from public, anon, authenticated;
revoke all on function private.process_nexora_notifications() from public, anon, authenticated;

-- Scheduling is configured separately after confirming pg_cron is available and enabled.
