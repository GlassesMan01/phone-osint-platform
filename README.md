# Phone OSINT Platform

A web-based Open Source Intelligence (OSINT) platform that analyzes phone numbers using **20 OSINT tools** and presents results in a comparison table with Excel export.

## Live Demo

**[Deployed URL will be added after Vercel deployment]**

## GitHub Repository

**https://github.com/GlassesMan01/phone-osint-platform**

## OSINT Tools Used

| # | Tool | Type | Purpose |
|---|------|------|---------|
| 1 | **Numverify** | API | Phone validation, carrier, line type |
| 2 | **Abstract API** | API | Phone validation & formatting |
| 3 | **Veriphone** | API | Phone verification & carrier |
| 4 | **IPQualityScore** | API | Fraud scoring & risk analysis |
| 5 | **NumLookup** | API | Phone number lookup & validation |
| 6 | **APILayer** | API | Number verification |
| 7 | **Google Custom Search** | API | Web mentions of phone number |
| 8 | **LeakCheck** | API | Data breach lookup |
| 9 | **VirusTotal** | API | Threat intelligence search |
| 10 | **Phone Format Analyzer** | Built-in | Pakistani carrier detection (Jazz, Zong, Telenor, Ufone) |
| 11 | **Truecaller** | Info | Caller ID & spam detection |
| 12 | **WhatsApp Check** | Info | WhatsApp profile lookup |
| 13 | **Telegram Check** | Info | Telegram account discovery |
| 14 | **PhoneInfoga** | Info | CLI-based phone OSINT |
| 15 | **Ignorant** | Info | Social platform registration check |
| 16 | **Sherlock** | Info | Username search across 400+ sites |
| 17 | **OSINT Industries** | Info | Aggregated OSINT from 600+ sources |
| 18 | **HackerTarget** | Info | Domain/IP reconnaissance |
| 19 | **Shodan** | Info | Internet-connected device intelligence |
| 20 | **AbuseIPDB** | Info | IP abuse tracking |

## Features

- Analyze any phone number with 20 OSINT tools simultaneously
- Individual tool result cards with status indicators (SUCCESS/ERROR/INFO/NO KEY)
- Side-by-side comparison table of all tool results
- **Export to Excel (.xlsx)** with multiple sheets:
  - Summary of all tools
  - Comparison table
  - Individual tool result sheets
- Pakistani phone number prefix detection (Jazz, Zong, Telenor, Ufone, SCO)
- Dark-themed responsive UI
- Real-time progress tracking

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/GlassesMan01/phone-osint-platform.git
cd phone-osint-platform
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure API keys

Copy the example environment file and add your free API keys:

```bash
cp .env.example .env
```

Sign up for free API keys at:
- Numverify: https://numverify.com/signup
- Abstract API: https://www.abstractapi.com/phone-validation-api
- Veriphone: https://veriphone.io/
- IPQualityScore: https://www.ipqualityscore.com/create-account
- NumLookup: https://numlookupapi.com/
- APILayer: https://apilayer.com/marketplace/number_verification-api
- Google CSE: https://programmablesearchengine.google.com/
- LeakCheck: https://leakcheck.io/
- VirusTotal: https://www.virustotal.com/gui/join-us

### 4. Run the application

```bash
npm start
```

Open http://localhost:3000 in your browser.

## Usage

1. Enter a phone number (e.g., `+923001234567` or `03001234567`)
2. Click **Analyze Number** to query all 20 OSINT tools
3. View individual tool results in cards and the comparison table
4. Click **Export to Excel** to download results as `.xlsx`

## Deployment

The platform is deployed on Vercel:

```bash
vercel --prod
```

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **APIs**: 9 OSINT tool REST APIs + 11 informational tools
- **Excel Export**: SheetJS (xlsx library)
- **Deployment**: Vercel

## Course Info

**OSINT Course - Task 2**
Instructor: Hilmand Khan
Student: Khubab Ahmed

---

*All API tools use free tiers. No paid subscriptions required.*
