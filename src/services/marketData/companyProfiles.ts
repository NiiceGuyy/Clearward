/**
 * Beginner-friendly overview text, plus industry (a sub-category of
 * sector) and illustrative market cap for stocks. This is hand-written
 * mock content — a real integration would replace this with data from
 * a company-profile API endpoint.
 */

export interface CompanyProfileEntry {
  overview: string;
  industry?: string;
  /** Illustrative market cap in billions of dollars. Stocks only — funds report AUM differently, crypto has no shares. */
  marketCapB?: number;
}

export const COMPANY_PROFILES: Record<string, CompanyProfileEntry> = {
  // --- ETFs & bonds ---
  VOO: { overview: 'Tracks the S&P 500, a widely followed index of roughly 500 large US companies.' },
  VTI: { overview: 'Tracks nearly the entire US stock market — from large companies to small ones — in a single fund.' },
  SPY: { overview: 'One of the oldest and most-traded funds tracking the S&P 500 index of large US companies.' },
  QQQ: { overview: 'Tracks the Nasdaq-100, an index weighted toward large technology companies.' },
  IWM: { overview: 'Tracks the Russell 2000, an index of roughly 2,000 smaller US companies.' },
  VXUS: { overview: 'Holds stocks from thousands of companies outside the US, across developed and emerging markets.' },
  SCHD: { overview: 'Tracks an index of US companies with a history of consistently paying dividends.' },
  VNQ: { overview: 'Holds real estate investment trusts (REITs) that own things like offices, warehouses, and apartments.' },
  GLD: { overview: 'Tracks the price of gold by holding physical gold bullion in secure vaults.' },
  BND: { overview: 'Holds a broad mix of US government and corporate bonds in a single fund.' },
  AGG: { overview: 'Tracks a broad index of US investment-grade bonds, similar in spirit to BND.' },
  TLT: { overview: 'Holds long-term US Treasury bonds, which tend to be more sensitive to interest-rate changes.' },

  // --- Technology ---
  AAPL: { overview: 'Apple designs iPhones, Macs, and other devices, and runs services like the App Store and Apple Music.', industry: 'Consumer Electronics', marketCapB: 3800 },
  MSFT: { overview: 'Microsoft makes Windows, Office, and Azure cloud computing services used by businesses and consumers worldwide.', industry: 'Software & Cloud Services', marketCapB: 3500 },
  GOOGL: { overview: "Alphabet is Google's parent company — it runs search, YouTube, Android, and a large digital advertising business.", industry: 'Internet & Digital Advertising', marketCapB: 2100 },
  ORCL: { overview: 'Oracle builds database software and cloud tools that large businesses use to run their operations.', industry: 'Enterprise Software', marketCapB: 550 },
  CRM: { overview: 'Salesforce makes cloud software that helps companies manage their sales, customer service, and marketing.', industry: 'Cloud Software', marketCapB: 300 },
  ADBE: { overview: 'Adobe makes creative software like Photoshop and Acrobat, used by designers and businesses everywhere.', industry: 'Creative & Marketing Software', marketCapB: 220 },

  // --- Semiconductors ---
  NVDA: { overview: 'NVIDIA designs the computer chips that power video games, AI systems, and data centers.', industry: 'Semiconductors & AI Hardware', marketCapB: 4500 },
  AVGO: { overview: 'Broadcom makes chips and networking hardware used inside phones, data centers, and other tech infrastructure.', industry: 'Semiconductors & Infrastructure', marketCapB: 1500 },
  MU: { overview: 'Micron makes memory chips that store data inside phones, computers, and servers.', industry: 'Memory Chips', marketCapB: 250 },
  AMD: { overview: 'AMD designs computer processors that compete with Intel and NVIDIA for PCs, servers, and gaming.', industry: 'Semiconductors', marketCapB: 230 },
  INTC: { overview: 'Intel designs and manufactures the processors found in many PCs and servers.', industry: 'Semiconductors', marketCapB: 180 },

  // --- Consumer Discretionary ---
  AMZN: { overview: 'Amazon runs the largest online store in the US and Amazon Web Services, a major cloud computing business.', industry: 'E-Commerce & Cloud Computing', marketCapB: 2300 },
  TSLA: { overview: 'Tesla makes electric cars, batteries, and solar energy products.', industry: 'Electric Vehicles', marketCapB: 1400 },
  HD: { overview: 'The Home Depot is a home improvement retailer selling tools, building materials, and supplies.', industry: 'Home Improvement Retail', marketCapB: 400 },
  NKE: { overview: 'Nike designs and sells athletic shoes, clothing, and equipment.', industry: 'Athletic Apparel & Footwear', marketCapB: 110 },
  SBUX: { overview: 'Starbucks operates coffeehouses and sells coffee and related products around the world.', industry: 'Coffeehouses & Restaurants', marketCapB: 105 },

  // --- Consumer Staples ---
  WMT: { overview: 'Walmart is a large retailer operating discount stores, supercenters, and a growing online business.', industry: 'Discount & Grocery Retail', marketCapB: 720 },
  COST: { overview: 'Costco runs membership-only warehouse stores that sell groceries and general merchandise in bulk.', industry: 'Membership Warehouse Retail', marketCapB: 450 },
  PG: { overview: 'Procter & Gamble makes household and personal-care brands like Tide, Pampers, and Gillette.', industry: 'Household & Personal Products', marketCapB: 380 },
  KO: { overview: 'Coca-Cola makes and sells soft drinks and other beverages around the world.', industry: 'Beverages', marketCapB: 275 },

  // --- Communication Services ---
  META: { overview: 'Meta owns Facebook, Instagram, and WhatsApp, and makes most of its money from digital advertising.', industry: 'Social Media & Digital Advertising', marketCapB: 1700 },
  NFLX: { overview: 'Netflix is a subscription streaming service offering movies and TV shows.', industry: 'Streaming Entertainment', marketCapB: 330 },
  DIS: { overview: 'Disney owns film studios, theme parks, and streaming services like Disney+.', industry: 'Media, Entertainment & Theme Parks', marketCapB: 190 },
  T: { overview: 'AT&T provides wireless, internet, and other telecommunications services.', industry: 'Telecommunications', marketCapB: 165 },

  // --- Financials ---
  JPM: { overview: 'JPMorgan Chase is one of the largest banks in the US, offering everything from checking accounts to investment banking.', industry: 'Banking', marketCapB: 850 },
  V: { overview: 'Visa runs a global payment network that lets merchants accept card payments.', industry: 'Payment Networks', marketCapB: 620 },
  MA: { overview: 'Mastercard runs a global payment network similar to Visa, connecting banks, merchants, and cardholders.', industry: 'Payment Networks', marketCapB: 480 },
  BAC: { overview: 'Bank of America is a major US bank offering checking accounts, loans, and investment services.', industry: 'Banking', marketCapB: 340 },
  PYPL: { overview: 'PayPal lets people and businesses send and receive payments online.', industry: 'Digital Payments', marketCapB: 85 },

  // --- Healthcare ---
  LLY: { overview: 'Eli Lilly is a pharmaceutical company known for diabetes and weight-loss medications, among others.', industry: 'Pharmaceuticals', marketCapB: 950 },
  JNJ: { overview: 'Johnson & Johnson makes pharmaceuticals and medical devices.', industry: 'Pharmaceuticals & Medical Devices', marketCapB: 420 },
  ABBV: { overview: 'AbbVie is a pharmaceutical company known for immunology and other specialty medications.', industry: 'Biopharmaceuticals', marketCapB: 410 },
  UNH: { overview: 'UnitedHealth Group provides health insurance and healthcare services.', industry: 'Health Insurance & Services', marketCapB: 380 },
  PFE: { overview: 'Pfizer is a pharmaceutical company that develops and sells medications and vaccines.', industry: 'Pharmaceuticals', marketCapB: 145 },

  // --- Energy ---
  XOM: { overview: 'Exxon Mobil explores for, produces, and refines oil and natural gas.', industry: 'Oil & Gas', marketCapB: 480 },
  CVX: { overview: 'Chevron is an oil and gas company involved in energy exploration, production, and refining.', industry: 'Oil & Gas', marketCapB: 350 },

  // --- Industrials, Materials, Utilities, Real Estate ---
  CAT: { overview: 'Caterpillar makes construction and mining equipment used on job sites around the world.', industry: 'Construction & Mining Equipment', marketCapB: 175 },
  LIN: { overview: 'Linde produces industrial gases used in manufacturing, healthcare, and energy.', industry: 'Industrial Gases', marketCapB: 220 },
  NEE: { overview: 'NextEra Energy is a utility company and one of the largest producers of wind and solar power.', industry: 'Electric Utilities', marketCapB: 155 },
  PLD: { overview: 'Prologis owns and leases warehouses and distribution centers used for shipping and logistics.', industry: 'Industrial Real Estate (REIT)', marketCapB: 105 },

  // --- Crypto ---
  BTC: { overview: "Bitcoin is a decentralized digital currency that isn't issued or controlled by any government or company." },
  ETH: { overview: 'Ethereum is a decentralized computing platform whose native currency is ether (ETH).' },
  SOL: { overview: 'Solana is a blockchain platform designed for fast transactions, with its own native currency.' },
  DOGE: { overview: 'Dogecoin started as a joke cryptocurrency and has since developed a dedicated community of holders.' },
};
