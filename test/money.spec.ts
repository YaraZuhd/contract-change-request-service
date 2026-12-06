import { round2 } from '../src/common/money.util';

describe('round2', () => {
	it('rounds down when the third decimal is below 5', () => {
		expect(round2(1.234)).toBe(1.23);
	});

	it('rounds up when the third decimal is 5 or above', () => {
		expect(round2(1.237)).toBe(1.24);
	});

	it('rounds 1.005 up to 1.01', () => {
		expect(round2(1.005)).toBe(1.01);
	});

	it('rounds 1.255 up to 1.26', () => {
		expect(round2(1.255)).toBe(1.26);
	});
});
