import { describe, expect, it } from 'vitest';
import { interval, pgTable } from '~/pg-core/index.ts';

describe('pg interval column', () => {
	it('preserves an explicit precision of zero', () => {
		const table = pgTable('durations', {
			elapsed: interval({ precision: 0 }),
			elapsedWithFields: interval({ fields: 'day to second', precision: 0 }),
		});

		expect(table.elapsed.getSQLType()).toBe('interval(0)');
		expect(table.elapsedWithFields.getSQLType()).toBe('interval day to second(0)');
	});

	it('omits precision when it is not specified', () => {
		const table = pgTable('durations', {
			elapsed: interval(),
			elapsedWithFields: interval({ fields: 'day to second' }),
			elapsedWithPrecision: interval({ precision: 3 }),
		});

		expect(table.elapsed.getSQLType()).toBe('interval');
		expect(table.elapsedWithFields.getSQLType()).toBe('interval day to second');
		expect(table.elapsedWithPrecision.getSQLType()).toBe('interval(3)');
	});
});
