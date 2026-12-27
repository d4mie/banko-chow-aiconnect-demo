import { useEffect, useMemo, useState } from 'react';
import { AiChatPanel, AiSearch, useAiConnect } from '@tensorpass/aiconnect-react';
import { GUARDS, SEARCH_SYSTEM, SYSTEM_PROMPT } from './ai/client.ts';
import { CartDrawer } from './components/CartDrawer.tsx';
import { FaqList } from './components/FaqList.tsx';
import { ProductCard } from './components/ProductCard.tsx';
import { ToolResultCards } from './components/ToolResultCards.tsx';
import { WalletBanner } from './components/WalletBanner.tsx';
import {
  CATEGORIES,
  CATEGORY_LABELS,
  DIETARY_TAGS,
  PRODUCTS,
  type Category,
  type DietaryTag,
} from './data/catalog.ts';
import { DELIVERY_ZONES, HOURS, STORE } from './data/store.ts';
import { useCart } from './hooks/useCart.ts';
import { filterCatalog } from './lib/catalogQuery.ts';
import { shopTools, TOOL_LABELS } from './lib/shopTools.ts';

const SUGGESTIONS = [
  'Which spicy Street Burgers are under ₦6,000?',
  'Recommend a meal for two in Lekki',
  'Do you deliver to Yaba and how much is it?',
  'Add the Mainland Street Burger to my cart',
];

function StoreLinks({ className }: { className: string }) {
  return (
    <div className={className}>
      <a className="button button-ghost" href={STORE.website} target="_blank" rel="noreferrer">
        bankochow.com
      </a>
      <a className="button button-ghost" href={STORE.appStore} target="_blank" rel="noreferrer">
        App Store
      </a>
      <a className="button button-ghost" href={STORE.googlePlay} target="_blank" rel="noreferrer">
        Google Play
      </a>
    </div>
  );
}

export function App() {
  const cart = useCart();
  const { openPicker, state } = useAiConnect();
  const [cartOpen, setCartOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'all'>('all');
  const [dietary, setDietary] = useState<DietaryTag | 'all'>('all');

  const visible = useMemo(
    () => filterCatalog(PRODUCTS, { query, category, dietary, includeSoldOut: true }),
    [query, category, dietary],
  );

  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    if (!id) {
      return;
    }
    document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="page">
      <header className="site-header">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true" />
          <span>
            <strong>Banko Chow</strong>
            <em>Street Burgers · Lagos</em>
          </span>
        </a>
        <nav>
          <a href="#menu">Menu</a>
          <a href="#visit">Delivery</a>
          <a href="#faq">FAQ</a>
          <a href={STORE.website} target="_blank" rel="noreferrer">
            Order online
          </a>
        </nav>
        <div className="header-actions">
          <button type="button" className="button button-ghost" onClick={() => setPanelOpen(true)}>
            Ask Banko
          </button>
          <button type="button" className="button button-primary" onClick={() => setCartOpen(true)}>
            Cart · {cart.itemCount}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div>
            <p className="eyebrow">Born in Lagos · Street food with a classy twist</p>
            <h1>No. 1 Street Burger in Lagos!</h1>
            <p className="lede">
              Street Burgers on Agege bread, stuffed with suya wey dey burst brain or perfectly spiced chicken, washed
              down with freshly made zobo. Filter the menu, fill a demo cart, or ask Banko in your own words.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#menu">
                See the menu
              </a>
              <button type="button" className="button button-ghost" onClick={() => setPanelOpen(true)}>
                Ask Banko
              </button>
            </div>
            <StoreLinks className="store-links" />
          </div>
          <aside className="hero-card">
            <p className="eyebrow">Omo, this thing sweet die.</p>
            <p>Street Burgers from ₦5,000 · Zobo ₦1,500 with zero added sugar.</p>
            <p>Monday to Saturday 10:00–19:00 · Sunday pre-orders only</p>
            <p>Delivery across {DELIVERY_ZONES.map((zone) => zone.name).join(', ')}.</p>
          </aside>
        </section>

        <WalletBanner />

        <section className="search-panel" aria-labelledby="search-heading">
          <div className="section-heading">
            <p className="eyebrow">Search that answers</p>
            <h2 id="search-heading">Ask the menu a question</h2>
            <p>
              Type a craving, a budget, or a Lagos area. The answer uses Banko Chow’s own menu tools, on the AI account
              you connect.
            </p>
          </div>
          <AiSearch
            system={SEARCH_SYSTEM}
            tools={shopTools}
            placeholder="A spicy burger under ₦6,000, wings for sharing, delivery to Ikeja…"
            suggestions={SUGGESTIONS}
            toolLabels={TOOL_LABELS}
            guards={GUARDS}
            approval={{
              mode: 'ask',
              rules: [{ tool: 'add_to_cart', effect: 'ask' }],
            }}
            renderToolResults={(turn) => <ToolResultCards turn={turn} />}
            credit
          />
        </section>

        <section className="menu" id="menu">
          <div className="section-heading">
            <p className="eyebrow">Three ways to chow, and more</p>
            <h2>Menu</h2>
          </div>
          <div className="filters">
            <label>
              Search the menu
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Suya, wings, zobo…"
              />
            </label>
            <div className="chip-row" role="group" aria-label="Category">
              <button
                type="button"
                className={category === 'all' ? 'chip chip-on' : 'chip'}
                onClick={() => setCategory('all')}
              >
                All
              </button>
              {CATEGORIES.map((entry) => (
                <button
                  key={entry}
                  type="button"
                  className={category === entry ? 'chip chip-on' : 'chip'}
                  onClick={() => setCategory(category === entry ? 'all' : entry)}
                >
                  {CATEGORY_LABELS[entry]}
                </button>
              ))}
            </div>
            <div className="chip-row" role="group" aria-label="Tags">
              <button
                type="button"
                className={dietary === 'all' ? 'chip chip-on' : 'chip'}
                onClick={() => setDietary('all')}
              >
                Any tag
              </button>
              {DIETARY_TAGS.map((entry) => (
                <button
                  key={entry}
                  type="button"
                  className={dietary === entry ? 'chip chip-on' : 'chip'}
                  onClick={() => setDietary(dietary === entry ? 'all' : entry)}
                >
                  {entry}
                </button>
              ))}
            </div>
          </div>
          {visible.length === 0 ? (
            <p className="empty-note" role="status">
              Nothing on the menu matches those filters. Clear a filter or try another word.
            </p>
          ) : (
            <div className="product-grid">
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>

        <section className="visit" id="visit">
          <div className="section-heading">
            <p className="eyebrow">Pickup or delivery</p>
            <h2>Hours and delivery</h2>
          </div>
          <div className="visit-grid">
            <article>
              <h3>Order Banko Chow</h3>
              <p>{STORE.pickupNote}</p>
              <StoreLinks className="store-links" />
            </article>
            <article>
              <h3>Hours</h3>
              <ul className="hours-list">
                {HOURS.map((entry) => (
                  <li key={entry.day}>
                    <span>{entry.day}</span>
                    <span>{entry.hours}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article>
              <h3>Delivery areas</h3>
              <ul className="hours-list">
                {DELIVERY_ZONES.map((zone) => (
                  <li key={zone.id}>
                    <span>{zone.name}</span>
                    <span>₦{zone.feeNaira.toLocaleString('en-NG')}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
          <div className="visit-grid visit-grid-ai">
            <article>
              <h3>How the AI helper works</h3>
              <p>
                Chat and search run on the AI account you already use. Connect AI Wallet, or sign in with OpenRouter if
                the wallet is not installed. The shop does not keep a provider key, and the model can search this menu,
                check delivery, and add to your cart after you approve the change.
              </p>
              {state.status !== 'connected' ? (
                <button type="button" className="button button-primary" onClick={openPicker}>
                  Connect your AI
                </button>
              ) : (
                <p>Connected with {state.providerName}.</p>
              )}
            </article>
          </div>
        </section>

        <FaqList />
      </main>

      <footer className="site-footer">
        <p>Banko Chow · {STORE.tagline}</p>
        <StoreLinks className="store-links" />
        <p>AI Connect demo by Damilola Ogunnaike</p>
      </footer>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      <AiChatPanel
        system={SYSTEM_PROMPT}
        tools={shopTools}
        title="Ask Banko"
        intro="Ask about the menu, a budget, delivery, or your cart. Answers run on your own AI account."
        placeholder="A spicy Street Burger, please"
        suggestions={SUGGESTIONS}
        toolLabels={TOOL_LABELS}
        guards={GUARDS}
        approval={{
          mode: 'ask',
          rules: [{ tool: 'add_to_cart', effect: 'ask' }],
        }}
        renderToolResults={(turn) => <ToolResultCards turn={turn} />}
        open={panelOpen}
        onOpenChange={setPanelOpen}
        hideLauncher
        credit
      />
    </div>
  );
}
