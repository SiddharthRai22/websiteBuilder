const STORAGE_KEY = "webgen.heroIdentity";

export function readHeroIdentityCache() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!saved || saved.wasLoggedIn !== true) return null;
    return {
      wasLoggedIn: true,
      firstName: typeof saved.firstName === "string" && saved.firstName.trim()
        ? saved.firstName.trim()
        : "there",
    };
  } catch {
    return null;
  }
}

export function saveHeroIdentityCache(user) {
  const firstName = user?.name?.trim()?.split(/\s+/)[0];
  if (!firstName) {
    clearHeroIdentityCache();
    return;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ wasLoggedIn: true, firstName }));
  } catch {
    // Storage can be unavailable; the server remains the source of truth.
  }
}

export function clearHeroIdentityCache() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage can be unavailable; the server remains the source of truth.
  }
}
