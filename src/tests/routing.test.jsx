import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

describe('Client-Side Routing', () => {
  it('should render Home page at root route', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );
    
    expect(screen.getByText(/Welcome to My Portfolio/i)).toBeInTheDocument();
  });

  it('should navigate to Products page', async () => {
    render(
      <MemoryRouter initialEntries={['/products']}>
        <App />
      </MemoryRouter>
    );
    
    expect(await screen.findByText(/Product Catalog/i)).toBeInTheDocument();
  });

  it('should navigate to About page', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <App />
      </MemoryRouter>
    );
    
    expect(screen.getByText(/About Me/i)).toBeInTheDocument();
  });

  it('should navigate to Contact page', () => {
    render(
      <MemoryRouter initialEntries={['/contact']}>
        <App />
      </MemoryRouter>
    );
    
    expect(screen.getByText(/Get In Touch/i)).toBeInTheDocument();
  });

  it('should display navigation menu', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );
    
    const nav = screen.getByRole('navigation');
    expect(within(nav).getByRole('link', { name: /Home/i })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: /Products/i })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: /About/i })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: /Contact/i })).toBeInTheDocument();
  });

  it('should have Product Showcase logo', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );
    
    expect(screen.getByText(/Product Showcase/i)).toBeInTheDocument();
  });

  it('should render multiple routes with clear navigation', () => {
    const routes = ['/', '/products', '/about', '/contact'];
    
    routes.forEach((route) => {
      const { unmount } = render(
        <MemoryRouter initialEntries={[route]}>
          <App />
        </MemoryRouter>
      );
      
      // Should always have navigation
      expect(screen.getByText(/Product Showcase/i)).toBeInTheDocument();
      unmount();
    });
  });
});
