// Deprecated: signup data is now stored only through src/lib/authStorage.js
// (via AuthContext.signup), which never persists passwords. This shim remains
// so any stale import cleans up the legacy `userData` key — which older
// builds wrote with a plaintext password — instead of writing it again.
export default async function SetStorage() {
  window.localStorage.removeItem('userData');
}
