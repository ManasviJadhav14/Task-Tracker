import jwt from 'jsonwebtoken';
import ApiError from '../utils/ApiError.js';

const authverification = (req, res, next) => {
  const token = req.cookies.Token;

  if (!token) {
    return next(new ApiError(401, 'Authentication token missing'));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id };
    next();
  } catch (err) {
    return next(new ApiError(401, 'Invalid authentication token'));
  }
};

export default authverification;
