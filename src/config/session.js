module.exports = {
  secret: process.env.SESSION_SECRET || 'reds-demo-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 8,
    sameSite: 'lax'
  }
};
