/**
 * Licences and insurance. Fill in `value` and the item appears on the Home,
 * About, Commercial and Architects & builders pages. Empty items stay hidden.
 * Only enter what is current and in the name of this business.
 */
export const CREDENTIALS = [
  { label: "Private security business licence (Victoria)", value: "" },
  { label: "Private security individual operator licence", value: "" },
  { label: "Cabling registration", value: "" },
  { label: "Electrical work carried out by", value: "" },
  { label: "Public liability insurance", value: "" },
].filter((item) => item.value);
