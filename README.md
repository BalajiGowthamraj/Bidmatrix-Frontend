bidmatrix-frontend/
│
├── public/
│
├── src/
│   │
│   ├── app/                         # App-level setup
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── routes.jsx
│   │   └── providers.jsx            # Wraps AuthProvider etc.
│   │
│   ├── api/                         # Backend communication layer
│   │   ├── axios.js
│   │   ├── auth.api.js
│   │   ├── product.api.js
│   │   ├── auction.api.js
│   │   ├── bid.api.js
│   │   └── review.api.js
│   │
│   ├── features/                    # Domain-based modular structure
│   │
│   │   ├── auth/
│   │   │   ├── pages/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── context/
│   │   │   │   └── AuthContext.jsx
│   │   │   └── hooks/
│   │   │       └── useAuth.js
│   │   │
│   │   ├── auctions/
│   │   │   ├── pages/
│   │   │   │   ├── Auctions.jsx
│   │   │   │   └── AuctionDetails.jsx
│   │   │   ├── components/
│   │   │   │   ├── AuctionCard.jsx
│   │   │   │   ├── AuctionFilters.jsx
│   │   │   │   └── BidForm.jsx
│   │   │   └── hooks/
│   │   │       └── useAuctions.js
│   │   │
│   │   ├── products/
│   │   │   ├── components/
│   │   │   │   ├── ProductCard.jsx
│   │   │   │   └── ProductForm.jsx
│   │   │   └── pages/
│   │   │       ├── CreateProduct.jsx
│   │   │       └── EditProduct.jsx
│   │   │
│   │   ├── seller/
│   │   │   ├── pages/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── CreateAuction.jsx
│   │   │   │   └── MyAuctions.jsx
│   │   │
│   │   └── reviews/
│   │       ├── components/
│   │       │   ├── ReviewCard.jsx
│   │       │   └── ReviewForm.jsx
│   │
│   ├── shared/                      # Reusable across entire app
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── MainLayout.jsx
│   │   │   │
│   │   │   ├── ui/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   ├── Loader.jsx
│   │   │   │   └── ProtectedRoute.jsx
│   │
│   │   ├── hooks/
│   │   │   └── useDebounce.js
│   │
│   │   └── utils/
│   │       ├── formatCurrency.js
│   │       ├── formatDate.js
│   │       └── constants.js
│   │
│   ├── landing/                     # Landing page isolated
│   │   ├── LandingPage.jsx
│   │   └── components/
│   │       ├── Hero.jsx
│   │       ├── HowItWorks.jsx
│   │       ├── FeaturedAuctions.jsx
│   │       ├── WhyChooseUs.jsx
│   │       └── CTASection.jsx
│   │
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── styles/
│   │   ├── index.css
│   │   └── theme.js
│   │
│   └── pages/
│       └── NotFound.jsx
│
├── tailwind.config.js
├── vite.config.js
└── package.json