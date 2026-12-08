# Ruvilo Business Desk MVP

The hosted visual preview is at https://abdulwahid222.github.io/ruvilo-mobile-preview/. Use sample data only. Bills and profiles stay in that browser on that device; this MVP has no shared database, login, backup, or production accounting controls.

## Included

- Dashboard balances, recent transactions, payment method labels, and invoice-number search.
- A **Bills** screen with sales and purchases, the sales-minus-purchases difference, search, paid/unpaid filters, edit, PDF preview, JPG sharing to WhatsApp, PDF download and print, and an **Open WhatsApp chat** link when the bill has a customer phone number.
- A searchable saved-party picker and item picker. The party field can also accept a one-time customer name.
- A visible quantity field that works on mobile. **Basic** PDFs keep quantity × rate together and support long descriptions; **Tally format** PDFs show HSN/SAC, quantity, rate, GST, and amount columns.
- Invoice and credit-bill choices, editable invoice number, prefix/serial settings, payment status, payment method, due date, PO number, and place of supply.
- A floating **+** action sheet for the working sales invoice, receipt, purchase, and payment-out flows. Return/credit-note, quotation, challan, proforma, debit-note, purchase-order, and expense documents are not implemented yet.
- In Tally format, GST can be presented as CGST + SGST or IGST; the user selects the tax treatment. The PDF includes the existing supplier and customer business details, GSTINs when applicable, place of supply, HSN/SAC, item quantities, rates, tax split, and totals.
- Optional UPI QR image and authorized-signature image uploads for invoices, plus payment details and notes.
- Invoice preferences in **More**: default format, discount timing, due period, terms, and optional payment details printed on the PDF.
- Payment methods: cash, UPI, bank transfer, net banking, card, cheque, and a custom “Other” entry. Receipts/payments can be linked to an outstanding sales/purchase bill and update its due amount and status.
- **More** now opens with a business identity card, a sample invoice preview, and direct links to business details, invoice design/payment settings, and invoice numbering. Business name, phone, email, GSTIN, address, logo, and invoice color are editable.
- **Save bill** stores the bill and opens Bills. Viewing, sharing, printing, and downloading the PDF are separate actions.

## WhatsApp JPG sharing

On a supported phone browser over HTTPS, **WhatsApp JPG** opens the system share menu with the invoice pages attached as JPG images rendered from the same bill layout; choose WhatsApp, select the recipient, and tap Send. PDF download and print remain available. **Open WhatsApp chat** opens the customer chat using the saved phone number and prefills an invoice message. WhatsApp web links cannot attach a local image file automatically, so **Open WhatsApp chat** opens the saved customer conversation and the image must be attached there manually. The user still confirms and sends the message.

## Data and sharing limits

- Data is in browser local storage on each device. The PC and phone do not share saved parties, bills, or items through this static site.
- Invoice numbers are local and are not safe for multiple users or devices. The Supabase project is still only a starter schema.
- This static site does not provide authentication, shared storage, backups, or public customer invoice tracking.
- This is an MVP prototype, not production accounting or GST software. Tax treatment is selected manually; TDS, cess, additional charges, returns, quotes, challans, and e-invoice reporting are not automated. Validate tax rules, credit-note terminology, required fields, and financial reports before real use.
- PDFs are image-based to preserve the logo and layout; text cannot be selected or searched inside them.
- There is no full ledger, stock deduction, export, multi-user access, or audit trail yet.

## Updating the hosted preview

GitHub Pages rebuilds the hosted link after files are committed to the `main` branch. The working files on the PC are not automatically connected to GitHub; after changing them, upload the updated `index.html` and `README.md` to the repository and commit the changes. The public phone link stays the same.
