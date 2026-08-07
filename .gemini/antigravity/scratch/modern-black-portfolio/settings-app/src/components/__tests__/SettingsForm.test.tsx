import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SettingsForm } from '../SettingsForm';
import { vi, describe, it, expect, beforeEach } from 'vitest';

describe('SettingsForm Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders all form fields and submit button', () => {
    render(<SettingsForm />);

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/new password/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
    
    // Theme group
    expect(screen.getByText(/theme selector/i)).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /light/i })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /dark/i })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /system/i })).toBeInTheDocument();

    // Submit button
    expect(screen.getByRole('button', { name: /save changes/i })).toBeInTheDocument();
  });

  it('shows validation errors for empty fields on submit', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const submitButton = screen.getByRole('button', { name: /save changes/i });
    await user.click(submitButton);

    expect(await screen.findByText(/full name is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/email is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/password must be at least 8 characters long/i)).toBeInTheDocument();
  });

  it('validates email format', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const emailInput = screen.getByLabelText(/email address/i);
    await user.type(emailInput, 'invalid-email');

    const submitButton = screen.getByRole('button', { name: /save changes/i });
    await user.click(submitButton);

    expect(await screen.findByText(/please enter a valid email address/i)).toBeInTheDocument();
  });

  it('validates password minimum length of 8 characters', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const passwordInput = screen.getByLabelText(/new password/i);
    await user.type(passwordInput, '1234567');

    const submitButton = screen.getByRole('button', { name: /save changes/i });
    await user.click(submitButton);

    expect(await screen.findByText(/password must be at least 8 characters long/i)).toBeInTheDocument();
  });

  it('validates that passwords must match', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const passwordInput = screen.getByLabelText(/new password/i);
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i);

    await user.type(passwordInput, 'Password123');
    await user.type(confirmPasswordInput, 'DifferentPassword123');

    const submitButton = screen.getByRole('button', { name: /save changes/i });
    await user.click(submitButton);

    expect(await screen.findByText(/passwords do not match/i)).toBeInTheDocument();
  });

  it('applies aria-invalid and aria-describedby for accessibility', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const nameInput = screen.getByLabelText(/full name/i);
    expect(nameInput).toHaveAttribute('aria-invalid', 'false');

    const submitButton = screen.getByRole('button', { name: /save changes/i });
    await user.click(submitButton);

    // Wait for the input to be marked invalid
    await waitFor(() => {
      expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    });

    const errorMsg = await screen.findByText(/full name is required/i);
    expect(nameInput).toHaveAttribute('aria-describedby', errorMsg.id);
  });

  it('moves focus to the first error input on submit failure', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email address/i);

    // Form starts unfocused
    expect(document.body).toHaveFocus();

    const submitButton = screen.getByRole('button', { name: /save changes/i });
    await user.click(submitButton);

    // Focus should move to the first validation error field (Full Name)
    await waitFor(() => {
      expect(nameInput).toHaveFocus();
    });

    // Correct full name, but keep email empty, then submit again
    await user.type(nameInput, 'John Doe');
    await user.click(submitButton);

    // Focus should move to the next invalid field (Email Address)
    await waitFor(() => {
      expect(emailInput).toHaveFocus();
    });
  });

  it('submits form successfully with valid inputs and displays success status', async () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    const user = userEvent.setup();
    render(<SettingsForm />);

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email address/i);
    const passwordInput = screen.getByLabelText(/new password/i);
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i);
    const darkRadio = screen.getByRole('radio', { name: /dark/i });

    await user.type(nameInput, 'Alice Smith');
    await user.type(emailInput, 'alice@example.com');
    await user.type(passwordInput, 'validPassword123');
    await user.type(confirmPasswordInput, 'validPassword123');
    await user.click(darkRadio);

    const submitButton = screen.getByRole('button', { name: /save changes/i });
    await user.click(submitButton);

    // Verify it shows saving state
    expect(screen.getByText(/saving.../i)).toBeInTheDocument();

    // Verify the success toast appears after mock response (1.5s delay)
    const successToast = await screen.findByRole('status', {}, { timeout: 2000 });
    expect(successToast).toHaveTextContent(/settings updated/i);

    // Verify submit details were logged
    expect(logSpy).toHaveBeenCalledWith(
      'Successfully submitted settings:',
      expect.objectContaining({
        fullName: 'Alice Smith',
        email: 'alice@example.com',
        password: 'validPassword123',
        confirmPassword: 'validPassword123',
        theme: 'dark',
      })
    );
  });
});
