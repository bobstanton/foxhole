/**
 * Foxhole - Relaxed Profile
 * user-overrides-relaxed.js
 *
 * Relaxed overrides for Arkenfox user.js
 * Use this instead of user-overrides.js for less strict privacy settings
 * aimed at sites that break with strict settings (e.g., banking, payment gateways,
 * financial services, government sites, or other compatibility-sensitive sites).
 *
 */

// OCSP: Soft-fail. Using Hard-fail can block access when OCSP responders are unavailable
user_pref("security.OCSP.enabled", 1);

// TLS negotiation, older banking systems don't support safe renegotiation
user_pref("security.ssl.require_safe_negotiation", false);

// Strict pinning (2) can break with corporate proxies, some bank security software
// 1 = allow user MiTM (antivirus, corporate proxies)
user_pref("security.cert_pinning.enforcement_level", 1);

// Payment gateways often require referer headers for redirect validation
// 1 = only if base domains match (less strict than 2)
user_pref("network.http.referer.XOriginTrimmingPolicy", 1);
// Don't restrict cross-origin referers (breaks payment redirects)
user_pref("network.http.referer.XOriginPolicy", 0);

// Cookies: Some banks/payment gateways need third-party cookies for OAuth/SSO
// 4 = reject trackers (less strict than 5)
user_pref("network.cookie.cookieBehavior", 4);
// Allow cookies to persist normally
user_pref("network.cookie.lifetimePolicy", 0);

// Strict ETP/TCP can break SSO and payment flows
user_pref("browser.contentblocking.category", "standard");

/*** FINGERPRINTING PROTECTION: DISABLED FOR BANKING ***/
// Banks use fingerprinting for fraud detection - blocking it may flag your account
user_pref("privacy.fingerprintingProtection", false);
user_pref("privacy.fingerprintingProtection.pbmode", false);
user_pref("privacy.fingerprintingProtection.overrides", "");
// Ensure RFP is also disabled
user_pref("privacy.resistFingerprinting", false);

/*** CLIPBOARD: ALLOW ***/
// Login forms may need clipboard events for paste functionality
user_pref("dom.event.clipboardevents.enabled", true);

/*** HISTORY: ENABLE ***/
// Some fraud detection checks for history API access
user_pref("places.history.enabled", true);

/*** SESSION RESTORE & STARTUP ***/
// Warn before closing window or quitting
user_pref("browser.tabs.warnOnClose", true);
user_pref("browser.tabs.warnOnCloseOtherTabs", true);
user_pref("browser.warnOnQuit", true);
user_pref("browser.warnOnQuitShortcut", true);
user_pref("browser.sessionstore.warnOnQuit", true);
// Same as main config - restore session
user_pref("browser.startup.page", 3);
user_pref("browser.sessionstore.privacy_level", 0);
user_pref("browser.sessionstore.resume_from_crash", true);

/*** SESSION/CACHE: LESS AGGRESSIVE ***/
// Don't clear cookies on shutdown (stay logged in to bank)
user_pref("privacy.sanitize.sanitizeOnShutdown", false);
user_pref("privacy.clearOnShutdown_v2.cookiesAndStorage", false);
// Disable page thumbnails
user_pref("browser.pagethumbnails.capturing_disabled", true);
// Keep some bookmark backups
user_pref("browser.bookmarks.max_backups", 2);

/*** FORMS: ALLOW AUTOFILL ***/
// May want to remember bank login username (or use 1Password)
user_pref("browser.formfill.enable", true);
user_pref("signon.autofillForms", true);

/*** HTTPS-ONLY: KEEP ENABLED ***/
// Banks should always be HTTPS - keep this protection
user_pref("dom.security.https_only_mode", true);

/*** SAFE BROWSING: DISABLED ***/
// Sends data to Google and is not needed for banking sites to work.
// Arkenfox leaves it on, so it must be turned off here. uBlock Origin's lists
// still block many malicious sites.
// Disable Safe Browsing - master switches
user_pref("browser.safebrowsing.malware.enabled", false);
user_pref("browser.safebrowsing.phishing.enabled", false);
user_pref("browser.safebrowsing.downloads.enabled", false);
user_pref("browser.safebrowsing.downloads.remote.enabled", false);
user_pref("browser.safebrowsing.downloads.remote.block_potentially_unwanted", false);
user_pref("browser.safebrowsing.downloads.remote.block_uncommon", false);
user_pref("browser.safebrowsing.blockedURIs.enabled", false);
// Safe Browsing - Google 
user_pref("browser.safebrowsing.provider.google.updateURL", "");
user_pref("browser.safebrowsing.provider.google.gethashURL", "");
user_pref("browser.safebrowsing.provider.google.reportURL", "");
user_pref("browser.safebrowsing.provider.google.reportPhishMistakeURL", "");
user_pref("browser.safebrowsing.provider.google.reportMalwareMistakeURL", "");
user_pref("browser.safebrowsing.provider.google4.updateURL", "");
user_pref("browser.safebrowsing.provider.google4.gethashURL", "");
user_pref("browser.safebrowsing.provider.google4.reportURL", "");
user_pref("browser.safebrowsing.provider.google4.reportPhishMistakeURL", "");
user_pref("browser.safebrowsing.provider.google4.reportMalwareMistakeURL", "");
user_pref("browser.safebrowsing.provider.google4.dataSharing.enabled", false);
user_pref("browser.safebrowsing.provider.google4.dataSharingURL", "");
// Safe Browsing v5 [on by default FF147+]
user_pref("browser.safebrowsing.provider.google5.enabled", false);
user_pref("browser.safebrowsing.provider.google5.updateURL", "");
user_pref("browser.safebrowsing.provider.google5.gethashURL", "");
user_pref("browser.safebrowsing.realTime.enabled", false);
user_pref("browser.safebrowsing.globalCache.enabled", false);

/*** GEOLOCATION: DISABLED ***/
// No reason to enable for banking
user_pref("geo.enabled", false);
user_pref("geo.provider.network.url", "");
user_pref("geo.provider.use_geoclue", false);

/*** PRIVACY HEADERS ***/
// Global Privacy Control - sends GPC header to websites
user_pref("privacy.globalprivacycontrol.enabled", true);
// Strip tracking parameters from URLs (fbclid, utm_source, etc.)
user_pref("privacy.query_stripping.enabled", true);
user_pref("privacy.query_stripping.enabled.pbmode", true);

/*** DOWNLOADS ***/
// Uses the download directory; arkenfox prompts every time
user_pref("browser.download.useDownloadDir", true);
// Don't ask what to do with each file type - save automatically
user_pref("browser.download.always_ask_before_handling_new_types", false);
// Prevent download history leaking to OS recent files
user_pref("browser.download.manager.addToRecentDocs", false);
// Save downloads to most recently used folder
user_pref("browser.download.folderList", 2);

/*** UI MINIMALISM ***/
// Show the bookmarks toolbar only on the New Tab page
user_pref("browser.toolbars.bookmarks.visibility", "newtab");

/*** WEBGL: ALLOW ***/
// Some banks use WebGL for device fingerprinting as anti-fraud
user_pref("webgl.disabled", false);

/*** WEBRTC: ALLOW FOR VIDEO VERIFICATION ***/
// Some banks use video calls for identity verification
user_pref("media.peerconnection.enabled", true);
user_pref("media.navigator.enabled", true);
user_pref("media.navigator.video.enabled", true);
user_pref("media.getusermedia.screensharing.enabled", true);

/*** MISC: RELAXED DEFAULTS ***/
// Allow window manipulation (some sites use popups for 2FA)
user_pref("dom.disable_window_move_resize", false);
// Allow notifications (transaction alerts, etc.)
user_pref("dom.webnotifications.enabled", true);
user_pref("permissions.default.desktop-notification", 0);

/*** MOZILLA BLOAT: DISABLE ***/
// These don't affect banking compatibility

// Enable new Firefox Profiles UI
user_pref("browser.profiles.enabled", true);

// DevTools
user_pref("devtools.debugger.force-local", true);
// Disable "allow pasting" warning in DevTools console (self-XSS protection)
user_pref("devtools.selfxss.count", 100);

// Extensions
user_pref("extensions.getAddons.cache.enabled", false);
user_pref("extensions.systemAddon.update.enabled", false);

// Built-in translation
user_pref("browser.translations.enable", false);
user_pref("browser.translations.automaticallyPopup", false);
// AI features - "AI Controls" pane in about:preferences [FF153+]
// These mirror the AIControls enterprise policy; "blocked" removes the feature
// from the UI entirely, "default"/"available" leaves it exposed.
user_pref("browser.ai.control.default", "blocked");
user_pref("browser.ai.control.sidebarChatbot", "blocked");
user_pref("browser.ai.control.translations", "blocked");
user_pref("browser.ai.control.pdfjsAltText", "blocked");
user_pref("browser.ai.control.smartTabGroups", "blocked");
user_pref("browser.ai.control.linkPreviewKeyPoints", "blocked");
user_pref("browser.ai.control.smartWindow", "blocked");
user_pref("browser.ai.control.speechRecognition", "blocked"); // [FF157+]
user_pref("browser.ai.control.generatedWidgets", "blocked"); // [FF162+]
// AI Chatbot integration
user_pref("browser.ml.chat.enabled", false);
user_pref("browser.ml.chat.sidebar", false);
user_pref("browser.ml.chat.menu", false);
user_pref("browser.ml.chat.page", false);
user_pref("browser.ml.chat.shortcuts", false);
user_pref("browser.ml.chat.shortcuts.custom", false);
user_pref("browser.ml.chat.shortcuts.smartwindow", false);
user_pref("browser.ml.chat.provider", "");
user_pref("browser.ml.chat.providers", "");
user_pref("browser.ml.enable", false);
// Link Preview key points (local ML summarization) [FF137+]
user_pref("browser.ml.linkPreview.enabled", false);
user_pref("browser.ml.linkPreview.optin", false);
// Page Assist
user_pref("browser.ml.pageAssist.enabled", false);
// Smart Window (AI browsing assistant) [FF153+]
user_pref("browser.smartwindow.enabled", false);
// Smart Tab Groups (ML topic/grouping suggestions)
user_pref("browser.tabs.groups.smart.enabled", false);
user_pref("browser.tabs.groups.smart.userEnabled", false);
user_pref("browser.tabs.groups.smart.optin", false);
user_pref("browser.tabs.groups.smart.searchTopicEnabled", false);
// PDF alt-text generation (local ML model)
user_pref("pdfjs.enableAltText", false);
user_pref("pdfjs.enableUpdatedAddImage", false);
// AI-backed visual search
user_pref("browser.search.visualSearch.featureGate", false);
// Firefox Accounts / Sync
user_pref("identity.fxaccounts.enabled", false);
// UITour (Mozilla guided tours)
user_pref("browser.uitour.enabled", false);
// VPN promos
user_pref("browser.vpn_promo.enabled", false);
user_pref("browser.contentblocking.report.hide_vpn_banner", true);
// Built-in Mozilla VPN / IP Protection [FF150+]
user_pref("browser.ipProtection.enabled", false);
user_pref("browser.ipProtection.blockIPProtectionCallouts", true);
// Mozilla Monitor (breach monitoring)
user_pref("browser.contentblocking.report.monitor.enabled", false);
// Lockwise (password manager promo)
user_pref("browser.contentblocking.report.lockwise.enabled", false);
// Firefox Focus / mobile app promos
user_pref("browser.promo.pin.enabled", false);
user_pref("browser.promo.relay.enabled", false); // [FF156+]
user_pref("browser.contentblocking.report.show_mobile_app", false);
// Monitor / Relay / VPN upsells in the account (PXI) toolbar menu
user_pref("identity.fxaccounts.toolbar.pxiToolbarEnabled", false);
user_pref("identity.fxaccounts.toolbar.pxiToolbarEnabled.monitorEnabled", false);
user_pref("identity.fxaccounts.toolbar.pxiToolbarEnabled.relayEnabled", false);
user_pref("identity.fxaccounts.toolbar.pxiToolbarEnabled.vpnEnabled", false);
// Import-from-another-browser prompts
user_pref("browser.migrate.content-modal.about-welcome-behavior", "default");
user_pref("browser.migrate.preferences-entrypoint.enabled", false);
user_pref("browser.migrate.content-modal.import-all.enabled", false);
user_pref("browser.newtabpage.activity-stream.migrationExpired", true);
user_pref("browser.newtabpage.activity-stream.mobileDownloadModal.enabled", false);
user_pref("browser.newtabpage.activity-stream.mobileDownloadModal.variant-a", false);
user_pref("browser.newtabpage.activity-stream.mobileDownloadModal.variant-b", false);
user_pref("browser.newtabpage.activity-stream.mobileDownloadModal.variant-c", false);
// Firefox Relay (email masking)
user_pref("signon.firefoxRelay.feature", "disabled");
// Sponsored content on New Tab
user_pref("browser.newtabpage.activity-stream.showSponsored", false);
user_pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);
user_pref("browser.newtabpage.activity-stream.showSponsoredCheckboxes", false);
user_pref("browser.topsites.contile.enabled", false);
user_pref("browser.newtabpage.activity-stream.feeds.topsites", false);
// Firefox Suggest (sponsored suggestions in URL bar)
user_pref("browser.urlbar.quicksuggest.enabled", false);
user_pref("browser.urlbar.quicksuggest.online.enabled", false); // [FF144+] sends keystrokes to Mozilla
user_pref("browser.urlbar.suggest.quicksuggest.all", false); // [FF146+] replaces .nonsponsored
user_pref("browser.urlbar.suggest.quicksuggest.sponsored", false);
// URL bar feature suggestions
user_pref("browser.urlbar.addons.featureGate", false);
user_pref("browser.urlbar.amp.featureGate", false);
user_pref("browser.urlbar.fakespot.featureGate", false);
user_pref("browser.urlbar.mdn.featureGate", false);
user_pref("browser.urlbar.weather.featureGate", false);
user_pref("browser.urlbar.wikipedia.featureGate", false);
user_pref("browser.urlbar.yelp.featureGate", false);
user_pref("browser.urlbar.trending.featureGate", false);
user_pref("browser.urlbar.clipboard.featureGate", false);
user_pref("browser.urlbar.recentsearches.featureGate", false);
user_pref("browser.urlbar.flightStatus.featureGate", false); // [FF146+]
user_pref("browser.urlbar.sports.featureGate", false); // [FF146+]
user_pref("browser.urlbar.temporal.featureGate", false); // [FF160+]
// Extension/feature recommendations (CFR)
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.addons", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.features", false);
user_pref("extensions.getAddons.showPane", false);
user_pref("extensions.htmlaboutaddons.recommendations.enabled", false);
// Onboarding/Welcome screens
user_pref("browser.aboutwelcome.enabled", false);
user_pref("browser.preonboarding.enabled", false);
// "You haven't used Firefox in a while" refresh offer, shown after 60 days unused
user_pref("browser.disableResetPrompt", true);
user_pref("termsofuse.bypassNotification", true);
// New Tab weather widget (Accuweather)
user_pref("browser.newtabpage.activity-stream.showWeather", false);
user_pref("browser.newtabpage.activity-stream.system.showWeather", false);
// New Tab widgets [FF147+, on by default FF151+]
user_pref("browser.newtabpage.activity-stream.widgets.enabled", false);
// Personalized extension recommendations
user_pref("browser.discovery.enabled", false);
// Recommended stories on New Tab (formerly Pocket)
user_pref("browser.newtabpage.activity-stream.feeds.section.topstories", false);
// Homepage and new tab
user_pref("browser.startup.homepage", "about:blank");
// Clear distribution pinned sites (e.g. Fedora start page)
user_pref("browser.newtabpage.pinned", "[]");
// Default browser check
user_pref("browser.shell.checkDefaultBrowser", false);

// URL bar - disable suggestions on focus
user_pref("browser.urlbar.suggest.topsites", false);
user_pref("browser.urlbar.suggest.history", false);
user_pref("browser.urlbar.suggest.bookmark", true);
user_pref("browser.urlbar.suggest.openpage", true);
user_pref("browser.urlbar.suggest.engines", false);
user_pref("browser.urlbar.speculativeConnect.enabled", false);
user_pref("browser.urlbar.autoFill", false);

// Telemetry
user_pref("datareporting.healthreport.uploadEnabled", false);
user_pref("datareporting.policy.dataSubmissionEnabled", false);
user_pref("datareporting.policy.dataSubmissionPolicyBypassNotification", true);
user_pref("datareporting.usage.uploadEnabled", false);
user_pref("datareporting.healthreport.service.enabled", false);
user_pref("datareporting.healthreport.service.firstRun", false);
user_pref("toolkit.telemetry.enabled", false);
user_pref("toolkit.telemetry.unified", false);
user_pref("toolkit.telemetry.archive.enabled", false);
user_pref("toolkit.telemetry.newProfilePing.enabled", false);
user_pref("toolkit.telemetry.bhrPing.enabled", false);
user_pref("toolkit.telemetry.firstShutdownPing.enabled", false);
user_pref("browser.newtabpage.activity-stream.telemetry.privatePing.enabled", false); // on by default FF148+

// Crash reporter
user_pref("breakpad.reportURL", "");
user_pref("browser.tabs.crashReporting.sendReport", false);
user_pref("browser.crashReports.unsubmittedCheck.autoSubmit2", false);
user_pref("browser.crashReports.onDemand", false); // [FF148+] Mozilla can request reports remotely

// Normandy (remote experiments/settings)
user_pref("app.normandy.enabled", false);
user_pref("app.normandy.api_url", "");
user_pref("nimbus.rollouts.enabled", false); // [FF148+] remote rollouts between updates

// Captive portal detection (makes requests to Mozilla)
user_pref("network.captive-portal-service.enabled", false);
user_pref("captivedetect.canonicalURL", "");

/*** MOUSE WHEEL: DISABLE CTRL/CMD+WHEEL ZOOM ***/
// 1 = scroll instead of zoom (3). Not settable via policies.json (mousewheel.* is
// not in the Preferences policy allowlist), so it lives here for every profile.
// Keyboard zoom (Ctrl/Cmd +/-/0) still works.
user_pref("mousewheel.with_control.action", 1);
user_pref("mousewheel.with_meta.action", 1);
