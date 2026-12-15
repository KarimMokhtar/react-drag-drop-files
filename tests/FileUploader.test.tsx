import React from 'react';
import { render, screen } from '@testing-library/react';
import FileUploader from '../src/FileUploader';

jest.mock('../src/ImageAdd', () => () => null);

test.each(['Upload', 'Upload a file'])('renders "%s" once', (label) => {
  render(<FileUploader label={label} />);
  expect(screen.getByRole('button').textContent).toBe(label);
});
