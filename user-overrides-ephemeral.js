/**
 * Foxhole - Ephemeral Profile
 * user-overrides-ephemeral.js
 *
 * Applied on top of the Default profile. No browsing history is recorded,
 * but open tabs (with back/forward) and cookies survive a browser restart.
 *
 */

// Never record browsing history. Do NOT clear it on shutdown instead: setting
// clearOnShutdown_v2.browsingHistoryAndDownloads=true also discards the saved
// tabs. Back/forward comes from the session store, so it keeps working.
user_pref("places.history.enabled", false);
user_pref("privacy.clearOnShutdown_v2.browsingHistoryAndDownloads", false);

// Clear the rest on shutdown, but keep cookies/storage and site permissions
user_pref("privacy.sanitize.sanitizeOnShutdown", true);
user_pref("privacy.clearOnShutdown_v2.cache", true);
user_pref("privacy.clearOnShutdown_v2.downloads", true);
user_pref("privacy.clearOnShutdown_v2.formdata", true);
user_pref("privacy.clearOnShutdown_v2.cookiesAndStorage", false);
user_pref("privacy.clearOnShutdown_v2.siteSettings", false);
// Skip Firefox's one-time pref migration. In a new profile it switches history
// clearing on during the first shutdown, which loses the open tabs.
user_pref("privacy.sanitize.clearOnShutdown.hasMigratedToNewPrefs3", true);

// Restore tabs after a normal restart, a crash or a computer restart. Firefox
// saves tabs every 15s, so a crash can lose the last few seconds of changes.
user_pref("browser.startup.page", 3);
user_pref("browser.sessionstore.resume_from_crash", true);
user_pref("browser.sessionstore.privacy_level", 0);

// Preserve per-tab back/forward history so restored tabs behave like before restart
user_pref("browser.sessionstore.max_serialize_back", 10);
user_pref("browser.sessionstore.max_serialize_forward", 10);

// No form data
user_pref("browser.formfill.enable", false);

// No favicons/thumbnails cached to disk
user_pref("browser.shell.shortcutFavicons", false);
user_pref("browser.chrome.site_icons", false);
user_pref("browser.pagethumbnails.capturing_disabled", true);

// No bookmark backups for ephemeral sessions
user_pref("browser.bookmarks.max_backups", 0);

// No visited link styling (fingerprinting vector)
user_pref("layout.css.visited_links_enabled", false);
