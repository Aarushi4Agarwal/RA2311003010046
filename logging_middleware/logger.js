function log(level, message, meta = {}) {
  const time = new Date().toISOString();

  console.log(JSON.stringify({
    level,
    message,
    time,
    ...meta
  }));
}

module.exports = log;