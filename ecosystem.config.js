module.exports = {
  apps: [
    {
      name: 'psFormito',
      script: './dist/app.js',
      env_dev: {
        PORT: 8081,
        NODE_ENV: 'production'
      }
    }
  ]
};
