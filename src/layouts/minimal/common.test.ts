import { describe, expect, it } from 'vitest';
import { monogramOf } from './common';

describe('monogramOf', () => {
  it('uses the initials of the significant words', () => {
    expect(monogramOf('University of Codeforces')).toBe('UC');
    expect(monogramOf('Bangladesh University of Engineering and Technology')).toBe('BUET');
  });

  it('prefers an acronym in parentheses', () => {
    expect(monogramOf('Bangladesh University of Engineering, Science and Technology (BUEST), Dhaka')).toBe('BUEST');
  });

  it('caps long names at four letters and ignores punctuation', () => {
    expect(monogramOf('North South East West Central University')).toBe('NSEW');
  });

  it('works for Bangla names', () => {
    expect(monogramOf('ঢাকা বিশ্ববিদ্যালয়')).toBe('ঢ' + 'ব');
  });

  it('returns an empty string for an empty name', () => {
    expect(monogramOf('   ')).toBe('');
  });
});
