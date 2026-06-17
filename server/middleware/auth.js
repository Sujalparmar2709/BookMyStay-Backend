const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = function (req, res, next) {
    const authHeader = req.header("Authorization");
    const token = authHeader && authHeader.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No Token" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret_key");

        User.findById(decoded.id)
            .select("isHost name email")
            .then((user) => {
                if (!user) {
                    return res.status(401).json({ message: "Invalid Token" });
                }

                req.user = {
                    id: user._id.toString(),
                    _id: user._id,
                    isHost: user.isHost,
                    name: user.name,
                    email: user.email,
                };

                next();
            })
            .catch(() => res.status(401).json({ message: "Invalid Token" }));
    } catch (error) {
        res.status(401).json({ message: "Invalid Token" });
    }
}