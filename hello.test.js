// hello.test.js
const assert = require('assert');

describe('Hello World Suite', () => {
  it('should prove that 1 + 1 is 2', () => {
    assert.strictEqual(1 + 1, 2);
  });

  it('should prove that the CI/CD is working', () => {
    const status = "active";
    assert.strictEqual(status, "active");
  });
});