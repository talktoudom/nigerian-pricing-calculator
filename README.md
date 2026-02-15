# Nigerian Pricing & Profit Calculator

A production-ready web application for Nigerian freelancers and small business owners to calculate their minimum safe price, recommended pricing, and real monthly profit.

## Features

### Tab 1: Pricing Calculator
- Calculate your ideal pricing based on:
  - Desired monthly income
  - Number of jobs per month
  - Hours per job
  - All business expenses (data, fuel, electricity, tools, etc.)
  - Inflation buffer
  - Profit margin

- Get three pricing tiers:
  - **Minimum Safe Price**: Never go below this
  - **Recommended Price**: Your target (includes buffers)
  - **Premium Price**: For negotiations (25% above recommended)

- See detailed breakdown of how prices are calculated

### Tab 2: Profit Reality Check
- Input your current pricing
- See your real monthly profit
- Get warnings if you're underpricing
- Compare your current price vs recommended price

### Additional Features
- ✅ Mobile-first responsive design
- ✅ Real-time calculations as you type
- ✅ LocalStorage persistence (your data saved between visits)
- ✅ Reset all fields button
- ✅ Helpful tooltips for each input
- ✅ Nigerian Naira (₦) formatting
- ✅ Clean, professional UI
- ✅ Zero backend required - runs entirely in browser

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Deployment**: Optimized for Vercel

## Getting Started

### Prerequisites
- Node.js 18+ installed

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment to Vercel

### Option 1: Deploy via Vercel Dashboard (Easiest)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy" (Vercel auto-detects Next.js settings)
6. Done! Your app is live

### Option 2: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts and your app will be live in seconds

## Project Structure

```
nigerian-pricing-calculator/
├── app/
│   ├── page.tsx          # Main calculator component
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── next.config.js
```

## Formulas Used

### Pricing Calculator

1. **Hourly Rate** = Desired Monthly Income ÷ (Jobs per Month × Hours per Job)
2. **Total Monthly Expenses** = Data + Fuel + Electricity + Tools + Misc
3. **Expense Cost Per Job** = Total Monthly Expenses ÷ Jobs per Month
4. **Base Price** = (Hourly Rate × Hours per Job) + Expense Cost Per Job
5. **Adjusted Price** = Base Price × (1 + Inflation Buffer / 100)
6. **Final Target Price** = Adjusted Price × (1 + Profit Margin / 100)
7. **Minimum Safe Price** = Base Price
8. **Recommended Price** = Final Target Price
9. **Premium Price** = Final Target Price × 1.25

### Profit Reality Check

1. **Monthly Revenue** = Current Price × Jobs per Month
2. **Real Profit** = Monthly Revenue − Total Monthly Expenses
3. **Underpricing Alert** = Real Profit < Desired Monthly Income

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT

## Author

Built for Nigerian entrepreneurs to stop underpricing and start earning what they deserve.
