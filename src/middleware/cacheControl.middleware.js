const cacheControlMiddleware = (options = {}) => {
  const defaultHeader = options.defaultHeader || 'no-store, no-cache, must-revalidate, proxy-revalidate';

  return (req, res, next) => {
    if (req.method === 'GET') {
      res.setHeader('Cache-Control', options.maxAge ? `public, max-age=${options.maxAge}` : defaultHeader);
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
    } else {
      res.setHeader('Cache-Control', 'no-store');
    }
    next();
  };
};

export default cacheControlMiddleware;
