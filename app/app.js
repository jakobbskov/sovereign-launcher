const AUTH_VALIDATE_URL = "https://auth.innosocia.dk/api/auth/validate";

async function loadRegistry() {
  const res = await fetch("./app-registry.json", { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to load app registry: ${res.status}`);
  }
  return res.json();
}

function statusLabel(status) {
  if (status === "active") return "Active";
  if (status === "unavailable") return "Unavailable";
  if (status === "planned") return "Planned";
  return "Unknown";
}

function entryLabel(app) {
  if (app.status === "planned") return "Planned";
  if (app.status === "unavailable") return "Unavailable";
  return "Open app";
}

function cardLinkAttrs(app) {
  const disabled = app.status !== "active" || !app.url;
  return {
    href: disabled ? "#" : app.url,
    ariaDisabled: disabled ? "true" : "false"
  };
}

function setAuthState(state, detail = "") {
  const authStatus = document.getElementById("authStatus");
  if (!authStatus) return;

  if (state === "loading_auth") {
    authStatus.textContent = "Checking authentication...";
    return;
  }

  if (state === "authenticated") {
    authStatus.textContent = detail || "Authenticated.";
    return;
  }

  if (state === "unauthenticated") {
    authStatus.textContent = detail || "Not authenticated.";
    return;
  }

  if (state === "auth_unavailable") {
    authStatus.textContent = detail || "Authentication service unavailable.";
    return;
  }

  authStatus.textContent = detail || "Unknown auth state.";
}

async function checkAuth() {
  try {
    const res = await fetch(AUTH_VALIDATE_URL, {
      method: "GET",
      credentials: "include",
      cache: "no-store"
    });

    if (res.status === 401) {
      return { state: "unauthenticated", detail: "Not authenticated." };
    }

    if (!res.ok) {
      return {
        state: "auth_unavailable",
        detail: `Authentication service returned ${res.status}.`
      };
    }

    const data = await res.json().catch(() => null);

    if (data && data.authenticated === true) {
      const username = data.username ? ` as ${data.username}` : "";
      return { state: "authenticated", detail: `Authenticated${username}.` };
    }

    return { state: "unauthenticated", detail: "Not authenticated." };
  } catch (err) {
    console.error("Auth check failed:", err);
    return {
      state: "auth_unavailable",
      detail: "Authentication service unavailable."
    };
  }
}

function renderApps(apps) {
  const grid = document.getElementById("appGrid");
  if (!grid) return;

  if (!Array.isArray(apps) || apps.length === 0) {
    grid.innerHTML = "<p>No applications found.</p>";
    return;
  }

  const html = apps.map((app) => {
    const link = cardLinkAttrs(app);
    const safeName = escapeHtml(app.name || "Unnamed app");
    const safeDescription = escapeHtml(app.description || "");
    const safeStatus = escapeHtml(app.status || "unknown");
    const safeStatusLabel = escapeHtml(statusLabel(app.status));
    const safeEntryLabel = escapeHtml(entryLabel(app));
    const safeUrl = escapeHtml(link.href);

    return `
      <article class="app-card">
        <div>
          <span class="app-status status-${safeStatus}">${safeStatusLabel}</span>
        </div>
        <div>
          <h3>${safeName}</h3>
          <p class="app-description">${safeDescription}</p>
          <p class="app-meta">Auth required: ${app.requires_auth ? "Yes" : "No"}</p>
        </div>
        <a class="app-link" href="${safeUrl}" aria-disabled="${link.ariaDisabled}">
          ${safeEntryLabel}
        </a>
      </article>
    `;
  }).join("");

  grid.innerHTML = html;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function boot() {
  setAuthState("loading_auth");

  try {
    const apps = await loadRegistry();
    renderApps(apps);
  } catch (err) {
    console.error(err);
    const grid = document.getElementById("appGrid");
    if (grid) {
      grid.innerHTML = "<p>Failed to load application registry.</p>";
    }
  }

  const auth = await checkAuth();
  setAuthState(auth.state, auth.detail);
}

boot();
