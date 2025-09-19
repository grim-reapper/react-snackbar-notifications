import { render, screen, fireEvent } from '@testing-library/react';
import { SnackbarProvider, useSnackbar } from './index';

const TestComponent = () => {
  const { showSuccess } = useSnackbar();
  return <button onClick={() => showSuccess('Test message')}>Show</button>;
};

describe('Snackbar', () => {
  it('renders snackbar on show', async () => {
    render(
      <SnackbarProvider>
        <TestComponent />
      </SnackbarProvider>
    );
    const button = screen.getByText('Show');
    fireEvent.click(button);
    expect(await screen.findByText('Test message')).toBeInTheDocument();
  });
});