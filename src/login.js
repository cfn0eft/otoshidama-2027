// Generic input conversion only. No valid account identifier, expected password,
// verifier, or account-creation operation is shipped to the browser.
export function accountAddress(id) {
  const value=String(id).trim();
  if(!/^[a-zA-Z0-9._-]{1,64}$/.test(value))throw Error('IDとパスワードを確認してください。');
  return value+'@id.otoshidama.invalid';
}
export async function loginSecret(password) {
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(password));
  return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
}
