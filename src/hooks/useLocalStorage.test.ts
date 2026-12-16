import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns initial value when localStorage is empty', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'init'));

    expect(result.current[0]).toBe('init');
  });

  it('saves and restores value across hook remounts', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'init'));

    act(() => {
      result.current[1]('saved');
    });

    const { result: reloaded } = renderHook(() => useLocalStorage('test-key', 'init'));

    expect(reloaded.current[0]).toBe('saved');
  });

  it('falls back to initial value when localStorage contains invalid JSON', () => {
    localStorage.setItem('bad-key', '{invalid');

    const { result } = renderHook(() => useLocalStorage('bad-key', 'fallback'));

    expect(result.current[0]).toBe('fallback');
  });
});
