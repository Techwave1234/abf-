/* ============================================================
   Supabase client
   The client uses the project URL only, with no /rest/v1/ path.
   ============================================================ */

/* global supabase */
(function () {
  "use strict";

  var SUPABASE_URL = "https://hwlyifceobguuvktbaye.supabase.co";
  var SUPABASE_ANON_KEY = "sb_publishable_PEEjnqvtMJx2UpPre9DkHQ_GvgmO1gk";

  if (typeof supabase === "undefined" || !supabase.createClient) {
    console.error("Supabase script is not loaded. Check the CDN tag in index.html.");
    return;
  }

  var supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  // Let the other scripts on the page use the same client.
  window.supabaseClient = supabaseClient;
  window.SUPABASE_URL = SUPABASE_URL;
  window.SUPABASE_ANON_KEY = SUPABASE_ANON_KEY;
})();
