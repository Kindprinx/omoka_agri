# 🌾 Omoka na Agri - MVP

> **Smart Farming Starts Here**  
> A data-driven decision support system for Kenyan farmers, powered by AI.

---

## 🎯 Overview

Omoka na Agri helps first-time farmers make informed decisions about what to grow and raise. Users complete a 5-step assessment form, and our AI agronomist (Claude 3.5 Sonnet) analyzes their budget, land, location, and goals to deliver a personalized feasibility report via email.

**Key Features**:
- 🧠 **AI-Powered Analysis** — Claude 3.5 Sonnet evaluates viability based on local conditions
- 📍 **Kenya-Specific Data** — Real-time weather data for all 47 counties
- ✅ **Risk-First Thinking** — Designed to protect first-time farmers from costly mistakes
- 📧 **Automated Reports** — Email delivery with actionable recommendations

---

## 📁 Project Structure

```
omoka-mvp/
├── frontend/               # Multi-file frontend application
│   ├── index.html          # Main HTML (3 screens: Landing, Form, Submission)
│   ├── css/
│   │   └── design-system.css    # Afro-futurist design system
│   └── js/
│       ├── app.js          # Main application controller
│       └── utils/
│           ├── constants.js     # Form options (counties, farm types, etc.)
│           └── validation.js    # Form validation logic
│
├── automation/             # Backend automation (n8n)
│   ├── n8n_workflow.json   # Workflow configuration
│   └── airtable_schema.md  # Database schema documentation
│
└── README.md               # This file
```

---

## 🏗️ Architecture

### Frontend
- **Tech Stack**: Vanilla HTML, CSS, JavaScript (ES6 modules)
- **Design**: Afro-futurist organic aesthetic with warm earth tones
- **Features**:
  - 5-step wizard form with progress indicator
  - Interactive budget slider with live currency display
  - Inline validation with helpful error messages
  - All 47 Kenyan counties in dropdown
  - Fully responsive (mobile-first)

### Backend (n8n Automation)
- **Webhook** receives form data from frontend
- **Airtable** stores all submissions
- **OpenWeatherMap API** fetches real-time weather data
- **Claude AI (Anthropic)** analyzes farm viability
- **Gmail SMTP** sends personalized feasibility reports

---

## 🚀 Quick Start

### Option 1: Test Locally

1. **Open the frontend**:
   ```
   Simply open frontend/index.html in your browser
   ```

2. **Test the form**:
   - The app runs in **simulation mode** by default (no n8n needed)
   - Fill out the 5-step wizard form
   - Submit and see the success screen
   - Check browser console for form data

### Option 2: Deploy to Production

#### Frontend Deployment (Netlify/Vercel)

1. **Drag-and-drop** the `frontend/` folder to Netlify or Vercel
2. **No build step needed** — pure vanilla HTML/CSS/JS

#### Backend Setup (n8n)

1. **Import workflow**:
   - Open n8n instance
   - Import `automation/n8n_workflow.json`

2. **Configure credentials**:
   - Airtable API key & base ID
   - OpenWeatherMap API key
   - Anthropic (Claude) API key
   - Gmail SMTP credentials

3. **Get webhook URL**:
   - Activate n8n workflow
   - Copy the production webhook URL

4. **Update frontend**:
   - Open `frontend/js/app.js`
   - Find line ~450: `const webhookUrl = 'YOUR_N8N_WEBHOOK_URL_HERE';`
   - Replace with your actual n8n webhook URL

5. **Test end-to-end**:
   - Submit a form on your deployed frontend
   - Verify data appears in Airtable
   - Check that email is sent successfully

---

## 🎨 Design System

**Color Palette** (Afro-Futurist Organic):
- `--soil` (#3B1F0A): Deep brown for primary text
- `--harvest` (#C8872A): Golden amber for CTAs
- `--leaf` (#2C6E3F): Forest green for accents
- `--sky` (#D4EAD7): Soft sage for backgrounds
- `--cream` (#FAF5EB): Warm white for cards

**Typography**:
- **Headings**: Playfair Display (serif)
- **Body**: DM Sans (sans-serif)
- **Data**: DM Mono (monospace)

---

## 📊 Form Data Structure

The frontend sends this JSON to the n8n webhook:

```json
{
  "fullName": "Jane Wambui Mwangi",
  "email": "jane@example.com",
  "phone": "+254 712 345 678",
  "county": "Nairobi",
  "subCounty": "Kikuyu",
  "farmType": "crops",
  "interest": "Tomatoes, Kale",
  "landSize": "1.5",
  "budget": "75000",
  "waterSource": "borehole",
  "experience": "Less than 1 year",
  "currentSituation": "I work full-time",
  "goal": "Minimize Risk",
  "notes": "My neighbor grows tomatoes successfully"
}
```

---

## 🧪 Testing

**Manual Testing Checklist**:
- [ ] Landing page loads with correct design
- [ ] "Get My Free Report →" button transitions to form
- [ ] All 5 form steps render correctly
- [ ] Progress bar updates on step change
- [ ] Back/Next navigation preserves data
- [ ] Validation shows inline errors for required fields
- [ ] Budget slider updates currency display in real-time
- [ ] Form submission triggers loading state
- [ ] Success screen shows user's email
- [ ] "Submit Another Assessment" resets form

---

## 📝 Configuration

### Frontend Webhook URL

**File**: `frontend/js/app.js`, line ~450

```javascript
// 🔧 REPLACE THIS: Your n8n webhook URL
const webhookUrl = 'YOUR_N8N_WEBHOOK_URL_HERE';
```

Replace with your actual n8n production webhook URL:

```javascript
const webhookUrl = 'https://your-n8n-instance.app.n8n.cloud/webhook/submit-assessment';
```

### n8n Environment Variables

Required in your n8n instance:
- `AIRTABLE_API_KEY`
- `AIRTABLE_BASE_ID`
- `AIRTABLE_TABLE_NAME`
- `OPENWEATHER_API_KEY`
- `ANTHROPIC_API_KEY`
- `EMAIL_USER` (Gmail)
- `EMAIL_PASS` (Gmail app password)

---

## 🗺️ Roadmap

**Phase 1: MVP** ✅
- [x] Multi-step assessment form
- [x] Afro-futurist design system
- [x] n8n automation for AI analysis
- [x] Email report delivery

**Phase 2: Enhancements** 🚧
- [ ] User dashboard (save past assessments)
- [ ] SMS notifications (via Africa's Talking)
- [ ] Offline PWA for farmers without internet
- [ ] Community forum for peer advice

**Phase 3: Scale** 🔮
- [ ] Mobile app (React Native)
- [ ] Marketplace integration
- [ ] Video consultation booking
- [ ] Migration to Supabase + Next.js

---

## 🤝 Contributing

This is an MVP focused on delivering value to Kenyan farmers. Contributions welcome!

**Tech Stack Decisions**:
- **Frontend**: Vanilla JS chosen for simplicity (no build step, easy deployment)
- **Backend**: n8n chosen for rapid automation without managing servers
- **Database**: Airtable chosen for quick setup and future migration path

---

## 📄 License

MIT License - feel free to fork and adapt for your region!

---

## 🙏 Acknowledgments

- **Design Inspiration**: Afro-futurist aesthetics celebrating Kenyan agriculture
- **AI Partner**: Anthropic's Claude 3.5 Sonnet
- **Weather Data**: OpenWeatherMap
- **Target Audience**: First-time Kenyan farmers looking to start smart

---

**Built with ❤️ for Kenyan farmers**
