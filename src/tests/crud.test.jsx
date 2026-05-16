import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import ProjectForm from '../components/ProjectForm';
import ProjectList from '../components/ProjectList';

const renderWithRouter = (ui, { route = '/' } = {}) =>
  render(<MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>);

describe('CRUD Operations', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('ProjectForm Component', () => {
    it('should render form with empty fields', () => {
      const { container } = render(
        <ProjectForm onSave={() => {}} onCancel={() => {}} />
      );
      
      const titleInput = screen.getByLabelText(/Project Title/i);
      const descInput = screen.getByLabelText(/Description/i);
      
      expect(titleInput.value).toBe('');
      expect(descInput.value).toBe('');
    });

    it('should update form fields on input change', async () => {
      const user = userEvent.setup();
      render(
        <ProjectForm onSave={() => {}} onCancel={() => {}} />
      );
      
      const titleInput = screen.getByLabelText(/Project Title/i);
      await user.type(titleInput, 'Test Project');
      
      expect(titleInput.value).toBe('Test Project');
    });

    it('should validate required fields', () => {
      const mockSave = vi.fn();
      render(
        <ProjectForm onSave={mockSave} />
      );
      
      const submitBtn = screen.getByText(/Create Project/i);
      fireEvent.click(submitBtn);
      
      expect(mockSave).not.toHaveBeenCalled();
    });

    it('should call onSave with form data', async () => {
      const mockSave = vi.fn();
      const user = userEvent.setup();
      
      render(
        <ProjectForm onSave={mockSave} />
      );
      
      const titleInput = screen.getByLabelText(/Project Title/i);
      const descInput = screen.getByLabelText(/Description/i);
      const submitBtn = screen.getByText(/Create Project/i);
      
      await user.type(titleInput, 'New Project');
      await user.type(descInput, 'Project Description');
      await user.click(submitBtn);
      
      expect(mockSave).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'New Project',
          description: 'Project Description',
        })
      );
    });

    it('should prefill form when editing', async () => {
      const project = {
        id: 1,
        title: 'Existing Project',
        description: 'Existing description',
        technologies: 'React',
        link: 'https://example.com',
      };

      render(
        <ProjectForm project={project} onSave={() => {}} />
      );

      const titleInput = screen.getByLabelText(/Project Title/i);
      expect(titleInput.value).toBe('Existing Project');
    });
  });

  describe('ProjectList Component - CRUD', () => {
    it('should render empty state when no projects', () => {
      renderWithRouter(<ProjectList />);
      
      expect(screen.getByText(/No projects yet/i)).toBeInTheDocument();
    });

    it('should display projects from localStorage', () => {
      const mockProjects = [
        {
          id: 1,
          title: 'Project 1',
          description: 'Description 1',
          technologies: 'React',
          link: 'https://project1.com',
        },
      ];

      localStorage.setItem('projects', JSON.stringify(mockProjects));
      
      renderWithRouter(<ProjectList />);
      
      expect(screen.getByText('Project 1')).toBeInTheDocument();
      expect(screen.getByText('Description 1')).toBeInTheDocument();
    });

    it('should create a new project (CREATE)', async () => {
      const user = userEvent.setup();
      renderWithRouter(<ProjectList />);
      
      const addBtn = screen.getByText(/Add New Project/i);
      await user.click(addBtn);
      
      const titleInput = screen.getByLabelText(/Project Title/i);
      const descInput = screen.getByLabelText(/Description/i);
      const submitBtn = screen.getByText(/Create Project/i);
      
      await user.type(titleInput, 'New Project');
      await user.type(descInput, 'New Description');
      await user.click(submitBtn);
      
      await waitFor(() => {
        expect(screen.getByText('New Project')).toBeInTheDocument();
      });
    });

    it('should delete a project (DELETE)', async () => {
      const mockProjects = [
        {
          id: 1,
          title: 'Project to Delete',
          description: 'This will be deleted',
          technologies: '',
          link: '',
        },
      ];

      localStorage.setItem('projects', JSON.stringify(mockProjects));
      
      const user = userEvent.setup();
      renderWithRouter(<ProjectList />);
      
      const projectCard = screen.getByText('Project to Delete').closest('.project-card');
      const deleteBtn = within(projectCard).getByRole('button', { name: /Delete/i });
      
      window.confirm = () => true;
      await user.click(deleteBtn);
      
      await waitFor(() => {
        expect(screen.queryByText('Project to Delete')).not.toBeInTheDocument();
      });
    });

    it('should edit an existing project (UPDATE)', async () => {
      const mockProjects = [
        {
          id: 1,
          title: 'Original Title',
          description: 'Original Description',
          technologies: 'React',
          link: 'https://example.com',
        },
      ];

      localStorage.setItem('projects', JSON.stringify(mockProjects));
      
      const user = userEvent.setup();
      renderWithRouter(<ProjectList />);
      
      const editBtn = screen.getByText(/Edit/i);
      await user.click(editBtn);
      
      const titleInput = screen.getByLabelText(/Project Title/i);
      const submitBtn = screen.getByText(/Update Project/i);
      
      await user.clear(titleInput);
      await user.type(titleInput, 'Updated Title');
      await user.click(submitBtn);
      
      await waitFor(() => {
        expect(screen.getByText('Updated Title')).toBeInTheDocument();
      });
    });

    it('should read projects from localStorage (READ)', () => {
      const mockProjects = [
        {
          id: 1,
          title: 'Read Project 1',
          description: 'Desc 1',
          technologies: 'React',
          link: '',
        },
        {
          id: 2,
          title: 'Read Project 2',
          description: 'Desc 2',
          technologies: 'Vue',
          link: '',
        },
      ];

      localStorage.setItem('projects', JSON.stringify(mockProjects));
      
      renderWithRouter(<ProjectList />);
      
      expect(screen.getByText('Read Project 1')).toBeInTheDocument();
      expect(screen.getByText('Read Project 2')).toBeInTheDocument();
    });
  });
});
