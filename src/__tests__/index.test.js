import getHealthStatus from '../index';

test.each([
    ['healthy', { name: 'Маг', health: 90 }],
    ['wounded', { name: 'Маг', health: 50 }],
    ['wounded', { name: 'Маг', health: 30 }],
    ['wounded', { name: 'Маг', health: 15 }],
    ['critical', { name: 'Маг', health: 10 }],
])('should return %s for %j', (expected, character) => {
    const result = getHealthStatus(character);
    expect(result).toBe(expected);
});
