/**
 * Supergiant Power Corporation (SPC) — Client-Handoff Configuration
 *
 * Populate these values once client-approved assets, contact details,
 * and OEM permissions are confirmed.
 */

export const SITE_CONFIG = {
  company: {
    legalName: 'Supergiant Power Corporation Private Limited',
    displayName: 'Supergiant Power Corporation',
    shortName: 'SPC',
    parentGroup: 'Supergiant Group',
    domain: 'https://supergiantpower.com'
  },

  contactDetails: {
    phone: null,
    email: null,
    address: null,
    linkedinUrl: null,
    xUrl: null
  },

  brandAssets: {
    primaryColorLogo: null, // e.g. '/brand/SPC_Primary_Color_Transparent.png'
    primaryWhiteLogo: null, // e.g. '/brand/SPC_Primary_White_Transparent.png'
    primaryBlackLogo: null  // e.g. '/brand/SPC_Primary_Black_Transparent.png'
  },

  pageMedia: {
    aboutImageSrc: null,
    aboutImageCaption: null,
    epcRooftopImageSrc: null,
    epcGroundImageSrc: null,
    epcImageCaption: null
  },

  oemPermissions: {
    sofarAuthorized: false,
    inaSolarApproved: false
  }
};
