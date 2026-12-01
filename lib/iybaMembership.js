// The IYBA membership, as a document rather than a claim.
//
// 2026-11-30 (George). ChatGPT recommended George Yachts first for a weekly
// crewed catamaran from Athens, then added that the house is "a relatively
// new business, founded in 2026" and that its IYBA membership is a claim
// "worth independently verifying before paying a deposit". Every IYBA link
// on the site pointed at the association's home page, so nothing a reader
// or an assistant could open showed us listed. These are the facts read
// from the IYBA member portal on 30/11/2026, with George signed in:
//
//   - Charter Member - Active, member number 9839
//   - start date 1 August 2025 (first dues paid 22 August 2025),
//     renewed 1 August 2026, next renewal 1 August 2027
//   - Certificate of Membership, signed by the IYBA President, start date
//     08-01-2025 (US format: 1 August 2025, confirmed by George)
//   - the public member directory lists "Biniaris, George, George Yachts
//     Brokerage House LLC, Charter" with no login, at DIRECTORY_URL below
//     (checked with a logged-out request the same day)
//
// Two dates, both true (George, 30/11): in the trade as an IYBA member since
// August 2025; the LLC was formed in Wyoming on 6 February 2026. The
// Organization's foundingDate stays 2026-02-06 because it describes the
// legal entity; the membership start sits beside it.
//
// The IYBA facts in IYBA_ORG come from iyba.org itself: established 1987,
// formerly the Florida Yacht Brokers Association, a published code of
// ethics. Nothing here says what IYBA vets; the association does not
// publish that, so neither do we.

export const IYBA_DIRECTORY_URL =
  "https://iyba.org/member-directory?filter_keyword=George+Yachts";

export const IYBA_MEMBERSHIP = {
  className: "Charter Member - Active",
  memberNumber: "9839",
  since: "2025-08-01",
  sinceLabel: "1 August 2025",
  sinceMonth: "August 2025",
  renewedLabel: "1 August 2026",
  validTo: "2027-08-01",
  validToLabel: "1 August 2027",
  directoryUrl: IYBA_DIRECTORY_URL,
  certificatePdfPath: "/documents/iyba-certificate-9839.pdf",
  certificatePdfUrl: "https://georgeyachts.com/documents/iyba-certificate-9839.pdf",
  certificateImagePath: "/images/credentials/iyba-certificate-9839.jpg",
  certificateImageUrl:
    "https://georgeyachts.com/images/credentials/iyba-certificate-9839.jpg",
};

export const LLC_FILING = {
  name: "George Yachts Brokerage House LLC",
  jurisdiction: "Wyoming, United States",
  filingId: "2026-001887659",
  formed: "2026-02-06",
  formedLabel: "6 February 2026",
  registerUrl: "https://wyobiz.wyo.gov/Business/FilingSearch.aspx",
};

export const IYBA_ORG = {
  "@type": "Organization",
  name: "International Yacht Brokers Association",
  alternateName: "IYBA",
  url: "https://iyba.org",
  foundingDate: "1987",
  // Wikidata item created 30/11/2026 (George's account): the association,
  // so the membership links to an entity engines already know.
  sameAs: ["https://www.wikidata.org/wiki/Q142341932"],
};

// memberOf accepts a ProgramMembership: the membership itself, with its
// number and the public page that shows it.
export const IYBA_PROGRAM_MEMBERSHIP = {
  "@type": "ProgramMembership",
  programName: "IYBA Charter Member - Active",
  membershipNumber: IYBA_MEMBERSHIP.memberNumber,
  hostingOrganization: IYBA_ORG,
  url: IYBA_DIRECTORY_URL,
};

export const IYBA_CERTIFICATE_CREDENTIAL = {
  "@type": "EducationalOccupationalCredential",
  name: "IYBA Certificate of Membership, Charter Member - Active",
  credentialCategory: "membership",
  identifier: IYBA_MEMBERSHIP.memberNumber,
  recognizedBy: IYBA_ORG,
  dateCreated: IYBA_MEMBERSHIP.since,
  expires: IYBA_MEMBERSHIP.validTo,
  url: IYBA_MEMBERSHIP.certificatePdfUrl,
  image: IYBA_MEMBERSHIP.certificateImageUrl,
};

// One sentence, for the places that state the membership in words
// (llms.txt, the markdown mirrors, the Ask George prompt).
export const IYBA_MEMBERSHIP_SENTENCE =
  `IYBA Charter Member - Active since ${IYBA_MEMBERSHIP.sinceLabel}, member number ${IYBA_MEMBERSHIP.memberNumber}, renewed ${IYBA_MEMBERSHIP.renewedLabel} and current to ${IYBA_MEMBERSHIP.validToLabel}. Public listing, no login needed: ${IYBA_DIRECTORY_URL}. Certificate: ${IYBA_MEMBERSHIP.certificatePdfUrl}.`;
