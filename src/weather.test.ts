import { formatTemperature } from './weather';

describe('formatTemperature', () => {
  it('rounds Celsius for metric units', () => {
    expect(formatTemperature(3.4, 'metric')).toBe('3°C');
  });

  it('converts to Fahrenheit for imperial units', () => {
    expect(formatTemperature(20, 'imperial')).toBe('68°F');
  });
});
