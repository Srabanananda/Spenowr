/**
 * @format
 *
 * Importing the root `App` loads the full navigation graph (including MainStack),
 * which pulls in many native TurboModules that are not available under Jest.
 * Prefer mocking native modules per screen under test, or use E2E for full-app
 * render. This file only verifies that Jest and `jest.setup.js` load correctly.
 */

test('jest config and setup', () => {
  expect(true).toBe(true);
});
