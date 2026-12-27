import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { App } from './App.tsx';
import { PRODUCTS } from './data/catalog.ts';

vi.mock('@tensorpass/aiconnect-react', () => ({
  useAiConnect: () => ({
    state: { status: 'noWallet' },
    client: { disconnect: vi.fn() },
    openPicker: vi.fn(),
  }),
  AiSearch: () => <div>Search module</div>,
  AiChatPanel: () => null,
}));

describe('App menu', () => {
  it('shows the Banko Chow brand and all menu items', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'No. 1 Street Burger in Lagos!' })).toBeInTheDocument();
    expect(PRODUCTS).toHaveLength(16);
    for (const product of PRODUCTS) {
      expect(screen.getByRole('heading', { name: product.name })).toBeInTheDocument();
    }
  });

  it('links to the Banko Chow website, App Store, and Google Play', () => {
    render(<App />);
    const hrefs = screen.getAllByRole('link').map((link) => link.getAttribute('href'));
    expect(hrefs).toContain('https://bankochow.com');
    expect(hrefs).toContain('https://apps.apple.com/ng/app/banko-chow/id6831699812');
    expect(hrefs).toContain('https://play.google.com/store/apps/details?id=com.bankochow.app');
  });

  it('shows an empty state when the menu search matches nothing', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByPlaceholderText('Suya, wings, zobo…'), 'unicorn croissant from mars');
    expect(screen.getByRole('status')).toHaveTextContent(/Nothing on the menu matches/);
  });

  it('filters the menu to the drinks category', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Drinks' }));
    expect(screen.getByRole('heading', { name: 'Zobo' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Mainland' })).not.toBeInTheDocument();
  });

  it('filters the menu to suya items', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'suya' }));
    expect(screen.getByRole('heading', { name: 'Mainland' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Zobo' })).not.toBeInTheDocument();
  });

  it('clears a tag filter when the same chip is clicked again', async () => {
    const user = userEvent.setup();
    render(<App />);
    const suya = screen.getByRole('button', { name: 'suya' });
    await user.click(suya);
    expect(screen.queryByRole('heading', { name: 'Zobo' })).not.toBeInTheDocument();
    await user.click(suya);
    expect(screen.getByRole('heading', { name: 'Zobo' })).toBeInTheDocument();
  });
});
