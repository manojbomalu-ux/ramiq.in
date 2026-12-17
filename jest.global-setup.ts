// jest.global-setup.ts - runs once before all tests
module.exports = async () => {
  // Extend expect with jest-dom matchers
  // This runs after jest globals are available
  const { expect } = require('expect');
  require('@testing-library/jest-dom');
};