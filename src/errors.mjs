export class CertScopeError extends Error {
  constructor(message, code, options = {}) {
    super(message, options);
    this.name = "CertScopeError";
    this.code = code;
  }
}
