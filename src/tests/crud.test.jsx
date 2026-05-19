import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProjectList from '../components/ProjectList';

const renderWithRouter = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>);

describe('Product CRUD operations', () => {
  beforeEach(() => {
    localStorage.clear();
    window.confirm = vi.fn(() => true);
  });

  it('should display sample products', async () => {
    renderWithRouter(<ProjectList />);

    expect(await screen.findByText(/Smart Thermostat/i)).toBeInTheDocument();
    expect(screen.getByText(/Noise-Cancelling Headphones/i)).toBeInTheDocument();
  });

  it('should create a new product', async () => {
    renderWithRouter(<ProjectList />);

    await screen.findByText(/Smart Thermostat/i);
    fireEvent.click(await screen.findByRole('button', { name: /Add New Product/i }));
    await screen.findByRole('heading', { name: /Add New Product/i });

    fireEvent.change(screen.getByLabelText(/Product Name/i), { target: { value: 'Test Product' } });
    fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: 'A test product for the catalog.' } });
    fireEvent.change(screen.getByLabelText(/Category/i), { target: { value: 'Test' } });
    fireEvent.change(screen.getByLabelText(/Price/i), { target: { value: '25' } });
    fireEvent.change(screen.getByLabelText(/Stock Quantity/i), { target: { value: '10' } });
    fireEvent.change(screen.getByLabelText(/SKU/i), { target: { value: 'TP-001' } });

    fireEvent.click(screen.getByRole('button', { name: /Create Product/i }));

    await screen.findByRole('heading', { name: /Test Product/i });
  });

  it('should update an existing product', async () => {
    renderWithRouter(<ProjectList />);

    expect(await screen.findByText(/Smart Thermostat/i)).toBeInTheDocument();

    const editButtons = screen.getAllByRole('button', { name: /Edit/i });
    fireEvent.click(editButtons[0]);
    await screen.findByRole('heading', { name: /Edit Product/i });

    const nameInput = screen.getByLabelText(/Product Name/i);
    fireEvent.change(nameInput, { target: { value: 'Smart Thermostat Updated' } });
    fireEvent.click(screen.getByRole('button', { name: /Update Product/i }));

    await waitFor(() => {
      expect(screen.getByText(/Smart Thermostat Updated/i)).toBeInTheDocument();
    });
  });

  it('should delete a product', async () => {
    renderWithRouter(<ProjectList />);

    expect(await screen.findByText(/Smart Thermostat/i)).toBeInTheDocument();

    const deleteButton = await screen.findAllByRole('button', { name: /Delete/i });
    fireEvent.click(deleteButton[0]);

    await waitFor(() => {
      expect(screen.queryByText(/Smart Thermostat/i)).not.toBeInTheDocument();
    });
  });
});
