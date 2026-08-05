export const appConfig = {
  pagination: {
    defaultPage: 1,
    defaultLimit: 20,
    maxLimit: 100,
  },
  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 100,
  },
  bcrypt: {
    saltRounds: 12,
  },
};
