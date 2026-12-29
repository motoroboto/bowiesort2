(function initializeRemoteSaves() {
  const config = window.SUPABASE_CONFIG;
  let client;
  let setupError = "";

  if (!config?.url || !config.publishableKey) {
    setupError = "Supabase URL or publishable key is missing.";
  } else if (!window.supabase?.createClient) {
    setupError = "The Supabase client library did not load.";
  } else {
    try {
      client = window.supabase.createClient(
        config.url,
        config.publishableKey,
      );
    } catch (error) {
      setupError = `Could not initialize Supabase: ${error.message}`;
    }
  }

  function getClient() {
    if (!client) {
      throw new Error(setupError || "Supabase is unavailable.");
    }
    return client;
  }

  async function getData(request) {
    const { data, error } = await request;
    if (error) throw error;
    return data;
  }

  window.RemoteSaves = Object.freeze({
    available: Boolean(client),
    setupError,
    async getSession() {
      const { data, error } = await getClient().auth.getSession();
      if (error) throw error;
      return data.session;
    },
    onAuthStateChange(callback) {
      return getClient().auth.onAuthStateChange(callback);
    },
    async signUp(email, password) {
      return getData(getClient().auth.signUp({ email, password }));
    },
    async signIn(email, password) {
      return getData(
        getClient().auth.signInWithPassword({ email, password }),
      );
    },
    async signOut() {
      await getData(getClient().auth.signOut());
    },
    async listSaves(userId) {
      return getData(
        getClient()
          .from("saved_sorts")
          .select(
            "id, title, dataset_id, dataset_version, save_type, payload, created_at, updated_at",
          )
          .eq("user_id", userId)
          .order("updated_at", { ascending: false }),
      );
    },
    async createSave(userId, save) {
      return getData(
        getClient()
          .from("saved_sorts")
          .insert({ ...save, user_id: userId })
          .select(
            "id, title, dataset_id, dataset_version, save_type, payload, created_at, updated_at",
          )
          .single(),
      );
    },
    async updateSave(userId, saveId, save) {
      return getData(
        getClient()
          .from("saved_sorts")
          .update({ ...save, updated_at: new Date().toISOString() })
          .eq("user_id", userId)
          .eq("id", saveId)
          .select(
            "id, title, dataset_id, dataset_version, save_type, payload, created_at, updated_at",
          )
          .single(),
      );
    },
    async renameSave(userId, saveId, title) {
      return getData(
        getClient()
          .from("saved_sorts")
          .update({ title, updated_at: new Date().toISOString() })
          .eq("user_id", userId)
          .eq("id", saveId)
          .select("id")
          .single(),
      );
    },
    async deleteSave(userId, saveId) {
      const deleted = await getData(
        getClient()
          .from("saved_sorts")
          .delete()
          .eq("user_id", userId)
          .eq("id", saveId)
          .select("id"),
      );
      if (deleted.length === 0) {
        throw new Error("That save could not be found or is no longer available.");
      }
    },
  });
})();
