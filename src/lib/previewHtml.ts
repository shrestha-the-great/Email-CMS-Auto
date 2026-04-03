/**
 * Lightweight preview helper: replace `{{ token }}` with sample text so the
 * iframe is easier to read. Template conditionals like `{% if %}` are left as-is.
 */
const SAMPLES: Record<string, string> = {
  vehicle_name: "Honda City",
  registration_number: "KA01AB1234",
  claim_number: "CLM-882910",
  customer_name: "Priya",
  vehicle_type: "PRIVATE_CAR",
  pickup_date: "12 Apr 2026",
  pickup_time: "10:00 AM",
  pickup_address: "12 MG Road, Bengaluru",
  claim_customer_timeline_link: "https://example.com/claim",
  cta_url: "https://example.com/action",
};

export function htmlForPreview(source: string): string {
  return source.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_m, key: string) => {
    return SAMPLES[key] ?? `[${key}]`;
  });
}
