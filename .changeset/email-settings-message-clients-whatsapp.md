---
"@epilot/email-settings-client": minor
"@epilot/message-client": minor
---

Update the email settings and message clients to the latest published specs.

- Email settings client, WhatsApp channel: `connectWhatsApp`, `getWhatsAppStatus`, `getWhatsAppNumberHealth`, `setWhatsAppNumberSharedInbox` and `disconnectWhatsApp`.
- Email settings client, sharing with partners: `listPartnerShares`, `getResourcePartnerShares`, `setResourcePartnerShares` and `listSharedWithMe`.
- Email settings client, Outlook folders: `listOutlookMailboxFolders` and `updateOutlookMailboxSyncFolders`. `MailboxSyncStatus` reports the progress per folder.
- Message client: a WhatsApp reply can carry one photo or PDF (`file`) and the client's own ID (`send_id`), which prevents sending a message twice. `text` is optional when there is a `file`. New error codes `WHATSAPP_FILE_NOT_SUPPORTED`, `WHATSAPP_FILE_NOT_SENT` and `WHATSAPP_SEND_UNKNOWN`.
