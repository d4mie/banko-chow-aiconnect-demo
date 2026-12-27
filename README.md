# Banko Chow — AI Connect Demo

**Live demo:** [banko-chow-ai-demo.netlify.app](https://banko-chow-ai-demo.netlify.app)

Banko Chow is the **No. 1 Street Burger in Lagos** — Street Burgers on Agege bread, stuffed with suya or spiced chicken and washed down with fresh zobo.

- Website: [bankochow.com](https://bankochow.com)
- iPhone app: [App Store](https://apps.apple.com/ng/app/banko-chow/id6831699812)
- Android app: [Google Play](https://play.google.com/store/apps/details?id=com.bankochow.app)

This is a standalone storefront demo built with **TensorPass AI Connect**. Visitors can browse the menu, plan a demo order, and ask questions using their own AI account — with no provider key held by the shop. No payments happen here; real orders go through bankochow.com or the Banko Chow apps.

## What it does

- **Menu & filters:** 16 Banko Chow items in naira (Street Burgers, Chop Life combos, sides, zobo, and Faaji boxes) with search, category, and tag filters.
- **AI Search & Menu Chat:** Built-in search bar (`AiSearch`) and chat panel (`AiChatPanel`) for menu picks, Lagos delivery fees, hours, and FAQs.
- **Demo cart with approval:** Visitors can plan an order, and adding an item through AI asks for confirmation first.
- **Works with or without a wallet:** Guides new visitors to install AI Wallet or sign in with OpenRouter, while keeping the full menu usable either way.

## AI Connect tools

| Tool | What it does |
| --- | --- |
| `search_menu` | Filter by keyword, category, tag, or max price |
| `get_item` | Get details for one menu item |
| `recommend_items` | Suggest up to three available picks |
| `get_store_info` | Opening hours and Lagos delivery areas |
| `check_delivery` | Quote a delivery zone and fee |
| `add_to_cart` | Add an item (asks the visitor to approve first) |
| `get_cart` | View the current demo cart |
| `search_faq` | Answer common shop questions |

## Stack

React, TypeScript, Vite, `@tensorpass/aiconnect`, and `@tensorpass/aiconnect-react` (`0.1.27`).

## Next step (v2)

Add a simple “What the AI can do” panel beside the search bar so visitors can see at a glance what runs automatically (browsing and FAQs), what asks first (adding to cart), and what never happens here (payments).
