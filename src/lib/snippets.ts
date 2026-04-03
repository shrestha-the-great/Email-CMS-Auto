export type PaletteSnippet = {
  id: string;
  label: string;
  description: string;
  html: string;
};

export const PALETTE_SNIPPETS: PaletteSnippet[] = [
  {
    id: "header-logo",
    label: "Header bar",
    description: "Logo row (table, centered)",
    html: `<!-- Block: header -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin-bottom:16px;">
  <tr>
    <td align="center" style="padding:12px 0;">
      <a href="#" target="_blank" style="display:inline-block;text-decoration:none;">
        <img src="https://via.placeholder.com/120x32?text=Logo" alt="Logo" width="120" height="32" style="display:block;border:0;outline:none;">
      </a>
    </td>
  </tr>
</table>`,
  },
  {
    id: "heading",
    label: "Heading",
    description: "H1-style title cell",
    html: `<!-- Block: heading -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
  <tr>
    <td style="font-family:Inter, Arial, sans-serif;font-size:24px;font-weight:700;line-height:1.25;color:#040222;padding:8px 0;">
      Your headline here
    </td>
  </tr>
</table>`,
  },
  {
    id: "paragraph",
    label: "Paragraph",
    description: "Body copy",
    html: `<!-- Block: paragraph -->
<p style="margin:0 0 12px 0;font-family:Inter, Arial, sans-serif;font-size:14px;line-height:1.55;color:#434F5A;">
  Add your message. Use merge tags like <strong>{{customer_name}}</strong> when needed.
</p>`,
  },
  {
    id: "button",
    label: "Button (CTA)",
    description: "Bulletproof-style button",
    html: `<!-- Block: button -->
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:16px auto;">
  <tr>
    <td align="center" bgcolor="#3EB753" style="border-radius:5px;">
      <a href="{{cta_url}}" target="_blank" style="display:inline-block;padding:12px 24px;font-family:Inter, Arial, sans-serif;font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:5px;">
        Call to action
      </a>
    </td>
  </tr>
</table>`,
  },
  {
    id: "divider",
    label: "Divider",
    description: "Horizontal rule",
    html: `<!-- Block: divider -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:16px 0;">
  <tr>
    <td style="border-top:1px solid #E6E8EF;line-height:0;font-size:0;">&nbsp;</td>
  </tr>
</table>`,
  },
  {
    id: "two-col",
    label: "Two columns",
    description: "Simple 50/50 row",
    html: `<!-- Block: two columns -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
  <tr>
    <td width="50%" valign="top" style="padding:8px 8px 8px 0;font-family:Inter, Arial, sans-serif;font-size:14px;line-height:1.5;color:#434F5A;">
      Left column
    </td>
    <td width="50%" valign="top" style="padding:8px 0 8px 8px;font-family:Inter, Arial, sans-serif;font-size:14px;line-height:1.5;color:#434F5A;">
      Right column
    </td>
  </tr>
</table>`,
  },
  {
    id: "image",
    label: "Image",
    description: "Responsive image block",
    html: `<!-- Block: image -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:12px 0;">
  <tr>
    <td align="center">
      <img src="https://via.placeholder.com/560x200" alt="" width="560" style="max-width:100%;height:auto;display:block;border:0;">
    </td>
  </tr>
</table>`,
  },
  {
    id: "footer-mini",
    label: "Footer text",
    description: "Small legal / address lines",
    html: `<!-- Block: footer -->
<p style="margin:16px 0 0 0;font-family:Inter, Arial, sans-serif;font-size:10px;line-height:1.5;color:#5C5D66;">
  <strong>Company name</strong><br>
  Address line &middot; <a href="mailto:hello@example.com" style="color:#4A90E2;text-decoration:none;">hello@example.com</a>
</p>`,
  },
  {
    id: "spacer",
    label: "Spacer",
    description: "Vertical space",
    html: `<!-- Block: spacer -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td height="24" style="line-height:24px;font-size:0;">&nbsp;</td></tr></table>`,
  },
];

export function insertBeforeClosingBody(html: string, fragment: string): string {
  const lower = html.toLowerCase();
  const idx = lower.lastIndexOf("</body>");
  if (idx === -1) {
    return `${html}\n${fragment}\n`;
  }
  return `${html.slice(0, idx)}\n${fragment}\n${html.slice(idx)}`;
}
