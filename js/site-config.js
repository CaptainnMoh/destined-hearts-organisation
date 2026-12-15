/**
 * Destined Hearts Organisation — site settings
 *
 * Update this file when contact details or M-PESA payment details change.
 * The donation panel reads these values when the page loads.
 *
 * paymentMethod:
 *   "phone"  — M-PESA Send Money to a registered phone number (current method)
 *   "till"   — M-PESA Till / Buy Goods
 *   "paybill"— M-PESA Paybill
 *
 * Leave unused numbers as empty strings. Empty fields are not shown.
 * Do not put Daraja API keys, consumer secrets, or passkeys in this file.
 */
window.DHO = {
  siteUrl: "",
  name: "Destined Hearts Organisation",
  tagline: "Disability is not inability.",
  location: "Nairobi, Kenya",
  email: "destinedheartsorganisation2026@gmail.com",
  phoneDisplay: "0710 870 445",
  phoneTel: "+254710870445",
  phoneInternational: "+254 710 870 445",
  whatsappNumber: "254710870445",
  facebook: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/share/1ZmSiBzawQ/?mibextid=wwXIfr"
    },
    {
      label: "Facebook (second page)",
      href: "https://www.facebook.com/share/1ESMSM5XQ2/?mibextid=wwXIfr"
    }
  ],
  donation: {
    paymentMethod: "phone",
    phoneNumber: "0710870445",
    phoneDisplay: "0710 870 445",
    tillNumber: "",
    paybillNumber: "",
    accountReference: "",
    recipientName: "Antony Aoko",
    currency: "KES",
    suggestedAmounts: [100, 500, 1000, 2500, 5000],
    paymentInstructions: ""
  }
};
