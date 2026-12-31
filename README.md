# Ruvilo Business Desk MVP

Ruvilo is an early-stage, mobile-friendly business billing and record-keeping prototype built as a static web app with HTML, CSS, and JavaScript.

The hosted visual preview is at https://abdulwahid222.github.io/ruvilo-mobile-preview/. Use fictional sample data only. Bills and profiles are stored only in that browser on that device until cloud sync is added. Backups can be exported and imported as JSON; there is no shared database or login yet.

## Project status

This repository contains a working MVP/preview, not production accounting or GST-filing software. Review the limitations below before relying on any figures or tax summaries. There is currently no automated test suite or documented build process.

## Run locally

For a quick UI preview, open `index.html` in a modern browser. To test service-worker, offline, or installable-app behaviour, serve the repository through a local HTTP server or use the HTTPS hosted preview.

## Contributing

Bug reports and focused improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request. Use fictional data only; never publish real customer or business records.

## Included

- Dashboard balances, recent transactions, payment method labels, and invoice-number search.
- A **Bills** screen with sales and purchases, the sales-minus-purchases difference, search, paid/unpaid filters, edit, one **Share to WhatsApp** action with the bill attached as JPG, and a separate PDF download.
- A searchable saved-party picker and item picker. The party field can also accept a one-time customer name.
- A visible quantity field that works on mobile. **Basic** PDFs keep quantity × rate together and support long descriptions; **Tally format** PDFs show HSN/SAC, quantity, rate, GST, and amount columns.
- Invoice and credit-bill choices, editable invoice number, prefix/serial settings, payment status, payment method, due date, PO number, and place of supply.
- The **+** action sheet lists the reference sales and purchase transaction types. Invoice, received payment, purchase, and payment out work now; the other document choices are clearly marked Coming soon until their records and reports are implemented.
- When both states are known, Ruvilo selects CGST + SGST or IGST automatically; a per-invoice override is available. Overview shows Who owes you and Who you owe, with due aging and optional WhatsApp reminder text. More → Reports includes sales, purchase, party statement, outstanding-aging, and GST/HSN summaries with CSV download/share. The PDF includes the existing supplier and customer business details, GSTINs when applicable, place of supply, HSN/SAC, item quantities, rates, tax split, and totals.
- Optional UPI QR image and authorized-signature image uploads for invoices, plus payment details and notes.
- Invoice preferences in **More**: default format, discount timing, due period, terms, and optional payment details printed on the PDF.
- Export and restore a complete JSON backup from More & settings. Import shows record counts, asks before replacing data, and first preserves the current data in a verified safety-copy key. The Home screen reminds you after seven days without a backup when records exist.
- GSTIN format and checksum validation, state code inference, state dropdowns, and automatic CGST/SGST versus IGST selection when both states are known. Composition scheme bills show Bill of Supply without tax lines. Receipts/payments can be linked to an outstanding sales/purchase bill and update its due amount and status.
- **More** now opens with a business identity card, a sample invoice preview, and direct links to business details, invoice design/payment settings, and invoice numbering. Business name, phone, email, GSTIN, address, logo, and invoice color are editable.
- **Save bill** stores the bill and opens Bills. Viewing, sharing, printing, and downloading the PDF are separate actions.

## WhatsApp sharing

On a supported phone browser over HTTPS, the single **Share to WhatsApp** action opens the phone share menu with the invoice pages attached as JPG images from the same bill layout. The customer number is included in the share text when present. Choose WhatsApp, select that customer, and tap Send. A website cannot force WhatsApp to a specific chat or send without confirmation; that requires WhatsApp to handle the final recipient and send step. Download PDF remains a separate action.

## Data and sharing limits

- Data is in browser local storage on each device. The PC and phone do not share saved parties, bills, or items through this static site.
- Invoice numbers are local and are not safe for multiple users or devices. The Supabase project is still only a starter schema.
- This static site does not provide authentication, shared storage, cloud sync, or public customer invoice tracking. Each browser keeps its own data until cloud sync is implemented.
- This is an MVP prototype, not production accounting or GST software. Tax split is selected from the configured business and customer states, with an invoice-level override; GSTIN checks are format/check-digit checks and do not confirm active registration. TDS, cess, additional charges, returns, quotes, challans, and e-invoice reporting are not automated. Validate tax rules, credit-note terminology, required fields, and financial reports before real use.
- PDFs are image-based to preserve the logo and layout; text cannot be selected or searched inside them.
- There is no full ledger, stock deduction, multi-user access, or audit trail yet.

## Updating the hosted preview

GitHub Pages rebuilds the hosted link after files are committed to the `main` branch. The working files on the PC are not automatically connected to GitHub; after changing them, upload the updated `index.html` and `README.md` to the repository and commit the changes. The public phone link stays the same.


## Backup and restore

Use **More & settings → Backup & restore** to export or share a `ruvilo-backup-YYYY-MM-DD.json` file. Before an import replaces the current data, Ruvilo displays a count summary, asks for confirmation, and writes and verifies a safety copy of the current saved state. Keep exported files in a safe place. Backup files contain business and customer data, transactions, invoice settings, and embedded images such as the business logo and payment QR. Data remains stored only on the device/browser until cloud sync is added.


## Reports and reminders

Reports read saved records and calculate totals in integer paise; CSV files include a UTF-8 BOM. Only real sales invoices and purchase bills appear in bill summaries. Payment reminders open WhatsApp with a prepared message for the user to review and send. Ruvilo never sends automatically. A missing/invalid phone number offers Copy message. Reminder template preferences use a separate browser storage key, and the only party-record field changed by this feature is `lastReminderAt`. The GST summary is for reference; review it with a CA before filing.
