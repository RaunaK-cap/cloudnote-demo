import React from 'react';
import { render, screen } from '@testing-library/react';
import { Pricing } from '../sections/pricing';
import * as flags from '../lib/flagsmith';

jest.mock('../lib/flagsmith', () => ({
  useExperiment: jest.fn(),
}));

describe('Pricing flags', () => {
  it('shows yearly banner when flag is on', () => {
    flags.useExperiment.mockReturnValue('on');
    const { container } = render(<Pricing />);
    expect(container).toMatchSnapshot();
  });

  it('shows monthly layout when flag is off', () => {
    flags.useExperiment.mockReturnValue('off');
    const { container } = render(<Pricing />);
    expect(container).toMatchSnapshot();
  });
});
