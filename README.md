# Carrie Marketing

Marketing website for Carrie - AI-powered car recommendation platform. Features dealer onboarding with a beautiful 3-phase signup flow.

## Features

- 🎨 **Modern Design**: Built with Tailwind CSS, responsive and accessible
- 🌙 **Dark Mode**: Automatic theme switching with localStorage persistence
- 📱 **Responsive**: Mobile-first design
- 🔄 **Multi-Phase Onboarding**: 3-step dealer application process
- 🚀 **Fast**: Built with Vite for optimal performance

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Backend API running (see car-genie-backend)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

3. Edit `.env.local`:
   ```env
   VITE_API_URL=http://localhost:4000
   ```

### Development

Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Production Build

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── config/
│   └── api.ts                    # API endpoints configuration
├── modules/
│   ├── onboarding/
│   │   ├── phase1/index.tsx     # Introduction & benefits
│   │   ├── phase2/index.tsx     # Contact & business info
│   │   └── phase3/index.tsx     # Database connection details
│   ├── BuyersSection.tsx         # Buyer features
│   ├── SellersSection.tsx        # Seller benefits
│   ├── Hero.tsx                  # Landing hero section
│   ├── Navigation.tsx            # Top nav bar
│   └── Footer.tsx                # Footer
├── pages/
│   ├── homePage/index.tsx       # Main landing page
│   └── onboardingPage/index.tsx # Dealer onboarding flow
├── router/
│   ├── MainRouter.tsx           # React Router setup
│   └── routes.ts                # Route definitions
├── services/
│   └── dealer.service.ts        # API integration
├── types/
│   └── index.ts                 # TypeScript types
├── App.tsx
├── main.tsx
└── style.css                    # Global styles
```

## Features

### For Car Buyers
- AI-powered car recommendations
- Budget-based filtering
- Clear comparisons
- Direct dealer contact

### For Dealers
- **Phase 1**: Learn about partnership benefits
- **Phase 2**: Submit business information
  - Dealership name
  - Contact details
  - Inventory size (optional)
  - Staff capacity (optional)
- **Phase 3**: Database connection setup
  - Secure credential encryption
  - Read-only access
  - Connection validation

### Dark Mode
Automatically detects system preference and allows manual toggle. Preference saved to localStorage.

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | Yes | Backend API base URL |

## Deployment

Deploy to:
- **Vercel** (recommended)
- **Netlify**
- **Cloudflare Pages**
- Any static hosting service

### Vercel Deployment

1. Connect your GitHub repo
2. Set environment variable:
   ```
   VITE_API_URL=https://your-backend-api.com
   ```
3. Deploy!

## API Integration

The site connects to the car-genie-backend API:

- `POST /api/dealers/onboard` - Submit dealer application
- `POST /send-email` - Contact form submission

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing
- **Vite** - Build tool
- **ESLint** - Code linting

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

MIT
carrie-marketing/
├── src/
│   ├── main.ts      # Application entry point
│   └── style.css    # Global styles with Tailwind directives
├── index.html       # HTML entry point
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.ts
```
