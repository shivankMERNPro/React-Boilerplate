const env = {
  viteEncryptionKey: import.meta.env.VITE_ENCRYPTION_KEY ?? "",
  mode: import.meta.env.MODE ?? "",
};

export default env;
