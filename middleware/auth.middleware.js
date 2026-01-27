const { TOKEN } = require("../config/config");

//jwt implimentation can be done here

function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header) {
    return res.status(400).json({ message: "No token is provided." });
  }

  const token = header.slice(7);

  if (token !== TOKEN) {
    return res.status(400).json({ message: "Invalid token." });
  }

  next();
}

module.exports = { auth };
