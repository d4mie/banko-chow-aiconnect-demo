# Banko Chow — AI Connect demo

**Live demo:** [banko-chow-ai-demo.netlify.app](https://banko-chow-ai-demo.netlify.app)

Banko Chow is the **No. 1 Street Burger in Lagos**: Street Burgers on Agege bread, stuffed with suya wey dey burst brain or perfectly spiced chicken, washed down with freshly made zobo. Street food with a classy twist.

- Website: [bankochow.com](https://bankochow.com)
- iPhone app: [Banko Chow on the App Store](https://apps.apple.com/ng/app/banko-chow/id6831699812)
- Android app: [Banko Chow on Google Play](https://play.google.com/store/apps/details?id=com.bankochow.app)

This is a standalone, customer-facing storefront demo. Visitors can browse the Banko Chow menu, filter by category and tag, fill a demo cart, check delivery areas, read the FAQ, and ask about the menu through AI Connect. It does not take payment; real orders happen on bankochow.com or in the Banko Chow apps.

The AI features run on each visitor’s own AI account through TensorPass AI Connect (`@tensorpass/aiconnect` and `@tensorpass/aiconnect-react` 0.1.27). The shop does not hold a provider key.

## What the demo does

- Shows the Banko Chow menu with 16 items and prices in naira: Street Burgers (Mainland, Island, Linkbridge, plus sausage and cheese picks), Chop Life combos, sides and extras, zobo, and Faaji boxes.
- Filters the menu by search words, category, and tags such as spicy, suya, chicken, vegetarian, no added sugar, and for sharing.
- Keeps a demo cart for planning an order. Nothing is charged from this page.
- Shows opening hours and the four Lagos delivery areas with their fees.
- Answers menu, hours, delivery, FAQ, and cart questions with the visitor’s AI.
- Offers a search bar that answers (`AiSearch`) and a menu chat (`AiChatPanel`).
- Handles a visitor who does not yet have AI Wallet: the page explains how to install the wallet or sign in with OpenRouter, and the menu still works without connecting.
- Links to the Banko Chow website, App Store, and Google Play from the header, hero, and footer.
- Uses a frosted-glass layout with hover and press effects on buttons, and simple drawn illustrations for every menu item.

## How AI Connect is integrated

The page creates one `AiConnect` client and wraps the app in `AiConnectProvider`. The connect window stylesheet is imported once.

```ts
import { AiConnect } from '@tensorpass/aiconnect';
import { AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';

const client = new AiConnect({
  siteKey: import.meta.env.VITE_TENSORPASS_SITE_KEY,
  signInCallback: '/callback.html',
});
```

`callback.html` finishes an OpenRouter or TensorPass sign-in and returns the visitor to the shop.

The menu, hours, delivery areas, FAQ, and cart are exposed as an in-memory tool source (`listTools` / `callTool`), the same pattern the AI Connect React quickstart uses before a site has an MCP server:

| Tool | What it does |
| --- | --- |
| `search_menu` | Search by words, category, tag, or maximum price |
| `get_item` | Read one item by id |
| `recommend_items` | Suggest up to three available items |
| `get_store_info` | Hours and delivery areas |
| `check_delivery` | Quote a Lagos delivery area and its fee |
| `add_to_cart` | Add an item after the visitor approves the change |
| `get_cart` | Read the current cart |
| `search_faq` | Search the shop FAQ |

Invalid tool arguments return a `toolError(...)` result so the model can correct itself. Empty searches return an empty list and a plain message. `add_to_cart` uses AI Connect tool approval in Ask mode, so the visitor confirms the item before the cart changes.

A site key is optional for local browsing. With a key, TensorPass can offer free answers and Sign in with TensorPass. Create one with:

```bash
npx @tensorpass/aiconnect site-key your-domain.example
```

Put the public key in `.env.local` as `VITE_TENSORPASS_SITE_KEY`. The key works on `localhost`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173).

To try the chat with a wallet, install AI Wallet in Chrome, Edge, Brave, Opera, or Firefox and connect an account. Without the wallet, open Connect and sign in with OpenRouter.

```bash
npm test
npm run typecheck
npm run build
```

## Stack

React 19, TypeScript, and Vite, with `@tensorpass/aiconnect` and `@tensorpass/aiconnect-react`.

## Next step (v2)

Add a small “What the AI can do” panel beside the search bar: browsing the menu and FAQ happens automatically, adding to the cart asks the visitor first, and payment never happens on this page.
