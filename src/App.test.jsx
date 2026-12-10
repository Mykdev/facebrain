import { expect, test, vi } from 'vitest';
import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

vi.mock('react-particles-js', () => ({ default: () => null }));

test('renders the sign-in form', () => {
  render(<App />);

  expect(screen.getByLabelText('Email')).toBeInTheDocument();
  expect(screen.getByLabelText('Password')).toBeInTheDocument();
});
