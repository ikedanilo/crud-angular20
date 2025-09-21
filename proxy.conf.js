const PROXY_CONFIG = [
  {
    context: ['/api'],
    target: 'http://localhost:8080/',
    secure: false, // Em produção deve ser true (seria o "https")
    logLevel: 'debug'
  }
];

module.exports = PROXY_CONFIG;
