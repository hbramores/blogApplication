import { reactive } from "vue";
import { defineStore } from "pinia";

function decodeToken(token) {
  try {
    const payload = token.split(".")[1];
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(normalized));
  } catch {
    return null;
  }
}

export const useGlobalStore = defineStore("global", () => {
  const token = localStorage.getItem("token");
  const decoded = token ? decodeToken(token) : null;

  const user = reactive({
    token,
    id: decoded?.id || null,
    email: decoded?.email || null,
    isAdmin: Boolean(decoded?.isAdmin),
  });

  function setToken(newToken) {
    const newDecoded = decodeToken(newToken);

    localStorage.setItem("token", newToken);
    user.token = newToken;
    user.id = newDecoded?.id || null;
    user.email = newDecoded?.email || null;
    user.isAdmin = Boolean(newDecoded?.isAdmin);
  }

  function clearUser() {
    localStorage.removeItem("token");
    user.token = null;
    user.id = null;
    user.email = null;
    user.isAdmin = false;
  }

  return { user, setToken, clearUser };
});
