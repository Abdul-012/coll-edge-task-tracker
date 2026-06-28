let connectionPromise;
let modulesPromise;

const loadModules = async () => {
  if (!modulesPromise) {
    modulesPromise = Promise.all([
      import('../server/src/app.js'),
      import('../server/src/config/db.js')
    ]);
  }

  const [{ default: app }, { connectDB }] = await modulesPromise;
  return { app, connectDB };
};

const ensureDatabaseConnection = async () => {
  if (!connectionPromise) {
    const { connectDB } = await loadModules();
    connectionPromise = connectDB();
  }

  return connectionPromise;
};

module.exports = async function handler(req, res) {
  try {
    await ensureDatabaseConnection();
    const { app } = await loadModules();
    return app(req, res);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ message: 'Database connection failed.' });
  }
};
