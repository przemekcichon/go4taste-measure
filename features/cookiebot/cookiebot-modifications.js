window.addEventListener("CookiebotOnDialogInit", function(e) { 
  // Empty the unclassified category
  CookieConsentDialog.cookieTableUnclassified = CookieConsentDialog.cookieTableUnclassified.filter(function(nestedArray) {
    return !nestedArray;
  });
  // Zero the counter of the unclassified category
  CookieConsentDialog['cookieTableUnclassifiedCount'] = 0;

  CookieConsentDialog.cookieTableStatistics.forEach(function(nestedArray) {
    // Check if the first element of the nested array is one of the specified identifiers
    if (['FPGSID', 'FPID', 'FPLC'].includes(nestedArray[0])) {
        // Update the domain from 'go4taste.pl' to 'p.go4taste.pl'
        nestedArray.forEach(function(part, index) {
            if (part === 'go4taste.pl') {
                nestedArray[index] = 'p.go4taste.pl';
            }
        });
    }
  });
  // Remove the nested array with the first element 'g.gif'
  CookieConsentDialog.cookieTableStatistics = CookieConsentDialog.cookieTableStatistics.filter(function(nestedArray) {
    return nestedArray[0] !== 'g.gif';
  });
  
  // Decrease the 'cookieTableStatisticsCount' counter by 1
  CookieConsentDialog['cookieTableStatisticsCount'] -= 1;

  CookieConsentDialog.cookieTableNecessary.forEach(function(nestedArray) {
    // Check if the first element of the nested array is one of the specified identifiers
    if (['CookieConsent'].includes(nestedArray[0])) {
        // Update the domain from 'go4taste.pl' to 'cc.go4taste.pl'
        nestedArray.forEach(function(part, index) {
            if (part === 'go4taste.pl') {
                nestedArray[index] = 'cc.go4taste.pl';
            }
        });
    }
  });
  
  CookieConsentDialog.privacyPolicies.forEach(function(nestedArray) {
    // Check if the first element of the nested array is one of the specified identifiers
    if (['Google'].includes(nestedArray[1]) && !['fonts.googleapis.com'].includes(nestedArray[0]) && !['fonts.gstatic.com'].includes(nestedArray[0])) {
        // Update the name from 'Google' to 'Google Ads'
        nestedArray.forEach(function(part, index) {
            if (part === 'Google') {
                nestedArray[index] = 'Google Ads';
            }
        });
    }
  });
  
  CookieConsentDialog.privacyPolicies.forEach(function(nestedArray) {
    // Check if the first element of the nested array is one of the specified identifiers
    if (['fonts.googleapis.com'].includes(nestedArray[0]) || ['fonts.gstatic.com'].includes(nestedArray[0])) {
        // Update the name from 'Google' to 'Google Fonts'
        nestedArray.forEach(function(part, index) {
            if (part === 'Google') {
                nestedArray[index] = 'Google Fonts';
            }
        });
    }
  });

  CookieConsentDialog.privacyPolicies.push(
      ["p.go4taste.pl", "Google Analytics", "https://go4taste.pl/content/polityka-prywatnosci"],
      ["cc.go4taste.pl", "Cookiebot", "https://go4taste.pl/content/polityka-prywatnosci"],
      ["go4taste.pl", "Witryna GO4TASTE", "https://go4taste.pl/content/polityka-prywatnosci"],
      ["gtm.p.go4taste.pl","Google Tag Manager", "https://go4taste.pl/content/polityka-prywatnosci"]
  );

  // Shift from the provider to service mindset
  if(CookieConsentDialog.userCulture = 'pl') {
    CookieConsentDialog.providerLinkText = 'Dowiedz się więcej na temat tej usługi';
  } else {
    CookieConsentDialog.providerLinkText = 'Learn more about this service';
  }
});

window.addEventListener("CookiebotOnDialogDisplay", function(e) {
    // Hide the unclassified card
    document.getElementById(
        "CybotCookiebotDialogDetailBodyContentCookieContainerUnclassifiedCard"
    ).parentNode.style.display = "none";
  
    // Hide the preference card
    if (CookieConsentDialog.cookieTablePreferenceCount==0){
      document.getElementById(
          "CybotCookiebotDialogDetailBodyContentCookieContainerPreferenceCard"
      ).parentNode.style.display = "none";
    }

    // Reference to the advertising card's parent node
    var advertisingCardParent = document.getElementById(
        "CybotCookiebotDialogDetailBodyContentCookieContainerAdvertisingCard"
    ).parentNode;

    // Apply different styles based on screen resolution
    if (window.screen.width >= 1280) {
        // For screens with a minimum width of 1280px
        advertisingCardParent.style.marginBottom = "1.5em";
        advertisingCardParent.style.paddingBottom = "2em";
    } else {
        // For all other screens
        advertisingCardParent.style.marginBottom = "1em";
        // Optionally, reset paddingBottom to default or another value if needed
        // advertisingCardParent.style.paddingBottom = "default"; // Use the actual default value or leave it unset
    }
}, false);
