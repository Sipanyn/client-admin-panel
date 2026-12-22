// A random password without look-alike characters, for accounts the admin creates.
export const generatePassword = () => {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const limit = 256 - (256 % alphabet.length); // avoids a biased pick
  let out = "";
  while (out.length < 14) {
    const byte = crypto.getRandomValues(new Uint8Array(1))[0];
    if (byte < limit) out += alphabet[byte % alphabet.length];
  }
  return out;
};
