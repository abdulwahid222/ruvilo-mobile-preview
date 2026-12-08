# Ruvilo Business Desk MVP

Open `index.html` in a modern browser for a single-device preview. For phone access over the same Wi-Fi, use `run-ruvilo-server.bat`. It runs the included PowerShell file server and does not require Python.

## Included

- Dashboard balances, recent transactions, payment method labels, and invoice-number search.
- A **Bills** screen with sales and purchases, sales-minus-purchases total, party/number search, paid/unpaid filters, and edit actions.
- A searchable party picker and searchable item picker. Creating a party or item from the invoice flow returns to the bill.
- **Basic** PDF: quantity × rate in one column and support for long descriptions. **Tally format** PDF: separate HSN/SAC, quantity, rate, GST, and amount columns.
- Invoice and credit-bill choices, editable invoice number, prefix/serial settings, payment status, due amount, payment method, due date, PO number, and place of supply.
- Payment methods: cash, UPI, bank transfer, net banking, card, cheque, and a custom “Other” entry. Receipts/payments can be linked to an outstanding sales/purchase bill and update its due amount and status.
- Purchase records are currently total-based (supplier, reference, amount, amount paid, method, and note); they do not yet have purchase item lines.
- Business logo and custom invoice color.
- Sales bill PDF generation and a **WhatsApp PDF** action. On supported secure phone browsers, it shares the generated PDF through the phone’s share sheet; choose WhatsApp and the recipient there.

## Run from a PC and open on a phone

1. Keep the PC and phone on the same trusted Wi-Fi network.
2. Double-click `run-ruvilo-server.bat` in this folder. Leave its command window open.
3. If Windows Firewall asks, allow access on the **Private** network only.
4. Copy the exact `http://...:8000/` URL printed by the server window. The launcher also shows the PC’s network details.
5. On the phone, open that URL in a browser. Use `http`, keep `:8000`, and connect the phone to the same non-guest Wi-Fi as the PC.
6. Close the command window or press Ctrl+C when you are finished.

That local HTTP address is useful for trying the mobile layout. **Browser PDF sharing requires a secure context such as HTTPS**, so the WhatsApp PDF button may report that sharing is unavailable from this local HTTP address. For reliable phone-to-WhatsApp file sharing, serve the app over HTTPS or use a hosted HTTPS version. The Web Share API also opens the phone's share sheet; the user still chooses WhatsApp and a recipient.

## Data and sharing limits

- Data is in browser local storage on each device. The PC and phone do not share saved parties, bills, or items through this static server.
- Invoice numbers are local and are not safe for multiple users or devices. The Supabase project is still only a starter schema.
- The local server is a static file server. It does not provide authentication, shared storage, backups, or public customer invoice tracking.
- A `wa.me` click-to-chat link can open a WhatsApp chat with prefilled text; it cannot attach this locally generated PDF. The app's WhatsApp PDF button uses the phone's share sheet where supported, so the user chooses WhatsApp and the recipient. Automatic sending to a chosen number requires a hosted/secure file-sharing flow or a configured WhatsApp Business API.
- This is an MVP prototype, not production accounting or GST software. Validate tax rules, credit-note terminology, required fields, and financial reports before real use.
- PDFs are image-based to preserve the logo and layout; text cannot be selected or searched inside them.
- There is no full ledger, stock deduction, export, multi-user access, or audit trail yet.

The next milestone is a real app repository with authentication, business ownership, shared secure data, reliable invoice numbering, and production-grade invoice and payment records before connecting the existing Supabase starter project.
