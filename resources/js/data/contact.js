// Single source for every email call-to-action on the site.
// Quotation requests and general inquiries both go to the same inbox with the same CC list.
export const INQUIRY_EMAIL = "inquiries@wehlo.net";
export const INQUIRY_CC = ["faauy@usher.ph", "jordangabriel@usher.ph"];

export function buildMailto({ subject = "", body = "" } = {}) {
    const params = [`cc=${INQUIRY_CC.join(",")}`];
    if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
    if (body) params.push(`body=${encodeURIComponent(body)}`);
    return `mailto:${INQUIRY_EMAIL}?${params.join("&")}`;
}

export const generalInquiryMailto = buildMailto({
    subject: "Inquiry from wehlo.net",
    body: [
        "Hello WEHLO team,",
        "",
        "Name:",
        "Organization:",
        "Contact number:",
        "",
        "My inquiry:",
        "",
    ].join("\n"),
});
