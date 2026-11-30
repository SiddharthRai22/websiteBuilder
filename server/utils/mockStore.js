import crypto from "crypto";

// In-memory store used when MongoDB is offline/unconfigured in AI Studio
const users = new Map();
const websites = new Map();

export const mockStore = {
  findUserByEmail(email) {
    for (const user of users.values()) {
      if (user.email === email) return user;
    }
    return null;
  },

  findUserById(id) {
    return users.get(String(id)) || null;
  },

  createUser({ name, email, avatar }) {
    const now = new Date().toISOString();
    const user = {
      _id: crypto.randomUUID(),
      name: name || "Builder",
      email,
      avatar: avatar || "",
      credits: 100,
      plan: "free",
      createdAt: now,
      updatedAt: now,
    };
    users.set(user._id, user);
    return user;
  },

  updateUser(id, updates) {
    const user = users.get(String(id));
    if (!user) return null;
    Object.assign(user, updates, { updatedAt: new Date().toISOString() });
    return user;
  },

  createWebsite({ user, title, latestCode, slug, conversation }) {
    const now = new Date().toISOString();
    const website = {
      _id: crypto.randomUUID(),
      user: String(user),
      title: title || "Untitled Website",
      latestCode,
      slug,
      conversation: conversation || [],
      deployed: false,
      deployUrl: "",
      createdAt: now,
      updatedAt: now,
    };
    websites.set(website._id, website);
    return website;
  },

  findWebsitesByUser(userId) {
    const result = [];
    for (const site of websites.values()) {
      if (site.user === String(userId)) {
        result.push(site);
      }
    }
    return result;
  },

  findWebsiteByIdAndUser(id, userId) {
    const site = websites.get(String(id));
    if (!site || site.user !== String(userId)) return null;
    return site;
  },

  findWebsiteBySlug(slug) {
    for (const site of websites.values()) {
      if (site.slug === slug) return site;
    }
    return null;
  },

  saveWebsite(site) {
    site.updatedAt = new Date().toISOString();
    websites.set(site._id, site);
    return site;
  },
};
