// server/middleware/requireAuth.js
import jwt from 'jsonwebtoken';

const requireAuth = (req, res, next) => {
    try {
        req.auth = jwt.verify(req.cookies.token, process.env.JWT_SECRET);
    } catch {
        return res.status(401).json({ message: 'Duhet të hysh në llogari.' });
    }
    next();
};

export default requireAuth;
