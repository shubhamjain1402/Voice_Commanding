import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { useShoppingListStore, useUIStore } from '../store';

describe('App integration', () => {
  beforeEach(() => {
    localStorage.clear();
    useShoppingListStore.setState({ items: [], purchaseHistory: [], undoStack: [], isLoading: false });
    useUIStore.setState({ activeTab: 'list', toasts: [] });
  });

  it('opens and renders smart suggestions without crashing', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Suggestions' }));

    expect(await screen.findByRole('heading', { name: 'Suggestions' })).toBeInTheDocument();
    expect(await screen.findAllByRole('button', { name: 'Add to List' })).not.toHaveLength(0);
  });

  it('adds the correct item and quantity from a natural command', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByRole('textbox', { name: 'Command input' }), 'Add 2 bottles of water');
    await user.click(screen.getByRole('button', { name: 'Send command' }));

    await waitFor(() => expect(screen.getByRole('heading', { name: 'water' })).toBeInTheDocument());
    expect(screen.getByText('Qty: 2 bottle')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'of water' })).not.toBeInTheDocument();
  });

  it('routes substitute commands to alternative products', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByRole('textbox', { name: 'Command input' }), 'Suggest alternatives to milk');
    await user.click(screen.getByRole('button', { name: 'Send command' }));

    expect(await screen.findByRole('heading', { name: 'Suggestions' })).toBeInTheDocument();
    expect(await screen.findAllByText(/Alternative to/i)).toHaveLength(2);
  });
});
