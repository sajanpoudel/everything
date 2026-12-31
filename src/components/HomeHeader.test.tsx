import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HomeHeader } from './HomeHeader';

describe('HomeHeader', () => {
  it('links the Everything wordmark to the home page', () => {
    render(<HomeHeader />);
    expect(screen.getByRole('link', { name: 'Everything' })).toHaveAttribute('href', '/');
  });

  it('separates sign in from account creation', () => {
    render(<HomeHeader />);
    expect(screen.getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', '/auth/signin');
    expect(screen.getByRole('link', { name: 'Start a journal' })).toHaveAttribute(
      'href',
      '/auth/signup'
    );
  });
});
