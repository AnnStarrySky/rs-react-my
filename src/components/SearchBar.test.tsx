import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('calls onSearch with the city and default units on submit', () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);

    fireEvent.change(screen.getByLabelText(/city/iu), { target: { value: 'Moscow' } });
    fireEvent.click(screen.getByRole('button', { name: /search/iu }));

    expect(onSearch).toHaveBeenCalledWith({ city: 'Moscow', units: 'metric' });
  });
  it('does not call onSearch when the city is empty', () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);

    fireEvent.click(screen.getByRole('button', { name: /search/iu }));

    expect(onSearch).not.toHaveBeenCalled();
  });
  it('calls onSearch with the selected units', () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);

    fireEvent.change(screen.getByLabelText(/city/iu), { target: { value: 'Moscow' } });
    fireEvent.change(screen.getByLabelText(/units/iu), { target: { value: 'imperial' } });
    fireEvent.click(screen.getByRole('button', { name: /search/iu }));

    expect(onSearch).toHaveBeenCalledWith({ city: 'Moscow', units: 'imperial' });
  });
});
