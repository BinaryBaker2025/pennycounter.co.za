const { createClient } = require("@supabase/supabase-js");
const { getRequiredEnv } = require("./env");

let supabaseClient = null;

function getSupabaseAdmin() {
  if (supabaseClient) {
    return supabaseClient;
  }

  supabaseClient = createClient(
    getRequiredEnv("SUPABASE_URL"),
    getRequiredEnv("SUPABASE_SERVICE_ROLE_KEY"),
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    }
  );

  return supabaseClient;
}

module.exports = {
  getSupabaseAdmin
};
