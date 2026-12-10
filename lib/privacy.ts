import { site } from "./site";

// The consent wording shown next to the checkbox on the forms, based on
// Republic Act No. 10173, the Data Privacy Act of 2012.
// The company should have its Data Protection Officer or legal counsel review
// this wording.

const contact = site.emails[0];

export const privacyConsent = {
  // Inquiry form
  inquiry: `I consent to ${site.legalName} and its affiliated businesses using the personal information I provided to respond to my inquiry, in line with the Data Privacy Act of 2012 (RA 10173). My information will be kept confidential. I may request access, correction, or deletion, or withdraw this consent, by contacting ${contact}.`,

  // Job application form
  application: `I consent to ${site.legalName} using the personal information and documents I submitted, including my resume, to evaluate my application, in line with the Data Privacy Act of 2012 (RA 10173). My information will be kept confidential. I may request access, correction, or deletion, or withdraw this consent, by contacting ${contact}.`,
};