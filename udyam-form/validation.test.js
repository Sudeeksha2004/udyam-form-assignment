import { validateAadhaar, validatePAN } from './validation';

test('valid Aadhaar passes', () => {
  expect(validateAadhaar('123456789012')).toBe(true);
});

test('invalid Aadhaar fails', () => {
  expect(validateAadhaar('12345')).toBe(false);
});

test('valid PAN passes', () => {
  expect(validatePAN('ABCDE1234F')).toBe(true);
});

test('invalid PAN fails', () => {
  expect(validatePAN('1234')).toBe(false);
});
