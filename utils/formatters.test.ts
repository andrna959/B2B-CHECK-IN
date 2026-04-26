
import { test, describe } from 'node:test';
import assert from 'node:assert';
import { getStatusColor, getStatusLabel, formatTime, formatDate } from './formatters.ts';
import { QueueStatus } from '../types.ts';

// Set TZ to UTC for deterministic date/time testing
process.env.TZ = 'UTC';

describe('formatters', () => {
  describe('getStatusColor', () => {
    test('returns blue for CALLED', () => {
      assert.strictEqual(getStatusColor(QueueStatus.CALLED), 'bg-blue-100 text-blue-700 border-blue-200');
    });

    test('returns purple for LOADING', () => {
      assert.strictEqual(getStatusColor(QueueStatus.LOADING), 'bg-purple-100 text-purple-700 border-purple-200');
    });

    test('returns emerald for COMPLETED', () => {
      assert.strictEqual(getStatusColor(QueueStatus.COMPLETED), 'bg-emerald-100 text-emerald-700 border-emerald-200');
    });

    test('returns amber for VERIFIED', () => {
      assert.strictEqual(getStatusColor(QueueStatus.VERIFIED), 'bg-amber-100 text-amber-700 border-amber-200');
    });

    test('returns red for REJECTED', () => {
      assert.strictEqual(getStatusColor(QueueStatus.REJECTED), 'bg-red-100 text-red-700 border-red-200');
    });

    test('returns slate for other statuses', () => {
      const defaultColor = 'bg-slate-100 text-slate-600 border-slate-200';
      assert.strictEqual(getStatusColor(QueueStatus.BOOKED), defaultColor);
      assert.strictEqual(getStatusColor(QueueStatus.CHECKED_IN), defaultColor);
      assert.strictEqual(getStatusColor(QueueStatus.AT_GATE), defaultColor);
      assert.strictEqual(getStatusColor(QueueStatus.EXITED), defaultColor);
      assert.strictEqual(getStatusColor(QueueStatus.CANCELLED), defaultColor);
      assert.strictEqual(getStatusColor(QueueStatus.NO_SHOW), defaultColor);
    });
  });

  describe('getStatusLabel', () => {
    test('returns correct labels for known statuses', () => {
      assert.strictEqual(getStatusLabel(QueueStatus.BOOKED), 'Booked');
      assert.strictEqual(getStatusLabel(QueueStatus.CHECKED_IN), 'Checked In');
      assert.strictEqual(getStatusLabel(QueueStatus.AT_GATE), 'Di Gerbang');
      assert.strictEqual(getStatusLabel(QueueStatus.VERIFIED), 'Menunggu');
      assert.strictEqual(getStatusLabel(QueueStatus.REJECTED), 'Ditolak');
      assert.strictEqual(getStatusLabel(QueueStatus.CALLED), 'Dipanggil');
      assert.strictEqual(getStatusLabel(QueueStatus.LOADING), 'Loading');
      assert.strictEqual(getStatusLabel(QueueStatus.COMPLETED), 'Selesai');
      assert.strictEqual(getStatusLabel(QueueStatus.EXITED), 'Keluar');
      assert.strictEqual(getStatusLabel(QueueStatus.CANCELLED), 'Batal');
    });

    test('returns status itself for unknown statuses', () => {
      // @ts-ignore - testing default case
      assert.strictEqual(getStatusLabel('UNKNOWN'), 'UNKNOWN');
    });
  });

  describe('formatTime', () => {
    test('returns "-" for null/undefined', () => {
      assert.strictEqual(formatTime(), '-');
      assert.strictEqual(formatTime(undefined), '-');
    });

    test('formats timestamp correctly in UTC', () => {
      const timestamp = new Date('2023-10-25T08:30:00Z').getTime();
      const formatted = formatTime(timestamp);
      // node:test with toLocaleTimeString might vary slightly depending on ICU,
      // but 'id-ID' with 2-digit hour/minute should be '08.30' or '08:30'
      assert.ok(formatted.includes('08') && formatted.includes('30'));
    });
  });

  describe('formatDate', () => {
    test('returns "-" for null/undefined', () => {
      assert.strictEqual(formatDate(), '-');
    });

    test('formats timestamp correctly in UTC', () => {
      const timestamp = new Date('2023-10-25T08:30:00Z').getTime();
      const formatted = formatDate(timestamp);
      // 'id-ID' formats 2023-10-25 to something like '25 Okt 2023'
      assert.ok(formatted.includes('25'));
      assert.ok(formatted.includes('2023'));
      // Depending on Node environment, month might be 'Okt' or 'Oct'
      assert.ok(formatted.toLowerCase().includes('okt') || formatted.toLowerCase().includes('oct'));
    });
  });
});
