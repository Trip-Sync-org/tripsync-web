export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=mobile.tripsync.live&pcampaignid=web_share";

/** Redirects the current browser window to the TripSync Google Play listing. */
export function openGooglePlay() {
  window.location.href = GOOGLE_PLAY_URL;
}
