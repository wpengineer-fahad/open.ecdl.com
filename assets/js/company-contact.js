/**
 * Open ECDL — Centralized Company Contact & Office Address Configuration
 * Single source of truth for the official ECDL office address across all pages.
 */
(function (root) {
  'use strict';

  const companyContact = {
    officeName: 'Ranks Business Center',
    floor: 'Level 4',
    street: 'Ka-218/1, Pragati Sarani',
    city: 'Dhaka',
    postalCode: '1229',
    country: 'Bangladesh',
    fullAddress: 'Ranks Business Center (Level 4), Ka-218/1, Pragati Sarani, Dhaka-1229, Bangladesh',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ranks+Business+Center%2C+Ka-218%2F1%2C+Pragati+Sarani%2C+Dhaka-1229%2C+Bangladesh'
  };

  root.OpenECDLCompanyContact = companyContact;
  if (typeof module === 'object' && module.exports) {
    module.exports = companyContact;
  }

  if (typeof document !== 'undefined') {
    const applyOfficeAddress = function () {
      document.querySelectorAll('[data-ecdl-office-address]').forEach(function (el) {
        const mode = el.getAttribute('data-ecdl-office-address');
        if (mode === 'street') {
          el.textContent = companyContact.officeName + ' (' + companyContact.floor + '), ' + companyContact.street;
        } else if (mode === 'city-postal') {
          el.textContent = companyContact.city + '-' + companyContact.postalCode + ', ' + companyContact.country;
        } else {
          el.textContent = companyContact.fullAddress;
        }
      });
      document.querySelectorAll('[data-ecdl-office-map-link]').forEach(function (el) {
        el.setAttribute('href', companyContact.mapUrl);
      });
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', applyOfficeAddress);
    } else {
      applyOfficeAddress();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
