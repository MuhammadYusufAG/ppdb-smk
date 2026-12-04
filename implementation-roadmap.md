# Landing Page PPDB SMK Bina Nusantara — Implementation Roadmap

## Project Transition: From Planning to Development

**Current Phase**: Project Planning & Design Brief ✓ (Completed)
**Next Phase**: React + Tailwind Implementation → Backend → Deployment

**Files in Project Folder**:
- `C:\Users\Lenovo\OneDrive\Dokumen\Program\hermes\app1\ppdb-frontend\planning.md` — Design brief & token system
- `C:\Users\Lenovo\OneDrive\Dokumen\Program\hermes\app1\ppdb-frontend\landing-page-prototype.html` — HTML mockup with all 12 sections

---

## Phase 1: React + Vite + Tailwind CSS Setup

### 1.1 Project Initialization
```
Command (terminal, in ppdb-frontend folder):
  npm create vite@latest . -- --react -- --template react
  npm install tailwindcss@latest postcss@latest autoprefixer@latest
  npx tailwindcss init -p
```

### 1.2 Tailwind Configuration (`tailwind.config.js`)
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandPrimary: "#1e293b",
        brandSecondary: "#3b82f6",
        backgroundPage: "#f8fafc",
        backgroundCard: "#ffffff",
        textPrimary: "#0f172a",
        textSecondary: "#64748b",
        accent: "#10b981",
        border: "#e2e8f0",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
```

### 1.3 PostCSS Configuration (`postcss.config.js`)
```javascript
module.exports = {
  plugins: {
    tailwindcss: true,
    autoprefixer: true,
  },
}
```

### 1.4 Index HTML (`index.html`)
Update `index.html` with proper meta tags, font preconnect, and Tailwind CDN or compiled CSS.

---

## Phase 2: Component Migration from HTML Prototype

### 2.1 Core Component Structure
Create React components based on the 12 sections from the HTML prototype:

```
src/components/
  ├── Navbar.jsx          → Section 1: Navbar & Identitas Sekolah
  ├── Hero.jsx            → Section 2: Hero Section
  ├── ProfilSekolah.jsx   → Section 3: Profil Sekolah
  ├── KeunggulanSekolah.jsx → Section 4: Keunggulan Sekolah
  ├── ProgramKeahlian.jsx → Section 5: Program Keahlian
  ├── InformasiPPDB.jsx   → Section 6: Informasi PPDB 2027/2028
  ├── JalurPendaftaran.jsx → Section 7: Jalur Pendaftaran
  ├── PersyaratanPendaftaran.jsx → Section 8: Persyaratan Pendaftaran
  ├── AlurPendaftaran.jsx → Section 9: Alur Pendaftaran
  ├── Faq.jsx             → Section 10: FAQ
  ├── KontakLokasi.jsx    → Section 11: Kontak & Lokasi
  └── Footer.jsx          → Section 12: Footer
```

### 2.2 Key Design Token Translations (from planning.md)

| CSS Variable | Tailwind Equivalent |
|-------------|---------------------|
| `--color-brand-primary` | `color-brand-primary` or `primary-600` |
| `--color-brand-secondary` | `color-brand-secondary` or `secondary-500` |
| `--color-background-page` | `bg-background-page` or `bg-gray-100` |
| `--color-text-primary` | `text-text-primary` or `text-gray-900` |
| `--color-border` | `border-border` or `border-200` |

### 2.3 Component-Styling Guidelines (from frontend-design skill)
- **Avoid** generic SaaS-card kit patterns (identical rounded cards, same shadow)
- **Use** unique visual treatment per section (as designed in HTML prototype)
- **Hero**: Single orchestrated page-load moment, fade-and-slide-up entrances
- **Typography**: Playfair Display (display) + Inter (body); type scale per *Elements of Typographic Style*
- **Layout**: 12-column responsive grid, mobile-first breakpoints
- **Motion**: Reduced motion respected via `prefers-reduced-motion` media query

### 2.4 Specific Component Notes

**Navbar Component**:
- Fixed position, white background, box-shadow
- Logo with Playfair Display font
- Nav links with hover transitions
- Mobile menu toggle (hamburger → X animation)
- Skip link for accessibility

**Hero Component**:
- Full viewport height, center-aligned content
- Headline with Playfair Display, letter-spacing -0.03em
- Two CTA buttons with proper hover states
- Background color `bg-background-page`

**KeunggulanSekolah Component**:
- Grid layout with auto-fit minmax
- Each card has unique left accent bar (`::before` pseudo-element)
- Hover: box-shadow increase + accent bar reveal
- Icon SVG with currentColor

**ProgramKeahlian Component**:
- Grid of 8 cards with gradient top bar on hover
- Each card has unique primary + secondary color gradient
- Icon in center with border-radius 50%

**AlurPendaftaran Component**:
- 8 step flowchart with numbering
- Each step has number + content
- Border-bottom separator between steps, opacity 1 (not 0.3)

**Faq Component**:
- Accordion pattern: question click reveals answer
- Open state changes question color to brand primary
- Each question/answer pair has border-bottom/border-top

---

## Phase 3: State Management & Interactivity

### 3.1 FAQ Accordion State
```javascript
// Use useState for each FAQ item open/close
const [openItems, setOpenItems] = useState([]);

const handleToggle = (index) => {
  if (openItems.includes(index)) {
    setOpenItems(openItems.filter((item) => item !== index));
  } else {
    setOpenItems([...openItems, index]);
  }
};
```

### 3.2 Mobile Menu State
```javascript
const [isMenuOpen, setIsMenuOpen] = useState(false);
// Toggle on menu button click
// Close on link click
```

### 3.3 CTA Success Notification
```javascript
// Use useState for alert show/hide
const [showAlert, setShowAlert] = useState(false);

const handleDaftarClick = () => {
  setShowAlert(true);
  // Set timeout to hide after 3 seconds
  setTimeout(() => setShowAlert(false), 3000);
};
```

### 3.4 Focus-Visible Management
- All interactive elements should have `:focus-visible` styles
- Use `outline: 2px solid var(--color-brand-primary)` with `outline-offset: 2px`
- Enhanced focus states in component CSS

---

## Phase 4: Backend with Node.js + Express.js

### 4.1 Project Setup
```
Command:
  mkdir backend
  cd backend
  npm init -y
  npm install express mongoose --save  (Note: user specified PostgreSQL + Prisma, not MongoDB)
```

### 4.2 Correct Backend Setup (per project spec)
Per the project brief, the backend should use:
- **Node.js** ✓
- **Express.js** ✓
- **JavaScript ES Modules** (use `.js` files with `type: "module"` in package.json)
- **JavaScript ES Modules** — import/export syntax

```json
// package.json
{
  "type": "module",
  "dependencies": {
    "express": "^4.18.2",
    "pg": "^8.11.3",  // PostgreSQL driver
    "dotenv": "^16.3.1"  // Environment variables
  }
}
```

### 4.3 Express Server (`src/server.js`)
```javascript
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get("/", (req, res) => {
  res.json({ message: "PPDB SMK Bina Nusantara API" });
});

// API routes will be added for:
// - POST /api/pendaftaran — Submit registration form
// - GET /api/ppdb/info — Get PPDB information
// - GET /api/jalur — Get registration pathways

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### 4.4 Environment Variables (` .env`)
```
PORT=3000
DATABASE_URL="postgresql://user:password@localhost:5432/ppdb_bina_nusantara"
NODE_ENV=development
```

### 4.5 API Endpoints Planning

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/pendaftaran` | POST | Submit new registration form data |
| `/api/ppdb/info` | GET | Get PPDB 2027/2028 information |
| `/api/jalur` | GET | Get available registration pathways |
| `/api/faqs` | GET | Get FAQ data |
| `/api/kontak` | GET | Get contact information |

### 4.6 PostgreSQL + Prisma ORM Setup
```
Command:
  npm install prisma --save-dev
  npx prisma init  (creates prisma/schema.prisma)

# prisma/schema.prisma
generator client {
  provider = "postgresql"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Pendaftaran {
  id        String    @id @default(uuid())
  namaLengkap String
  email       String
  noTelepon   String
  alamat      String
  programKeahlian String
  tahapPendaftaran String
  status      String    @default("pending")
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

model Faq {
  id        String    @id @default(uuid())
  pertanyaan String
  jawaban    String
  aktif      Boolean   @default(true)
  createdAt   DateTime  @default(now())
}
```

Run migrations:
```
npx prisma migrate dev --name init
```

### 4.7 REST API Routes

**POST `/api/pendaftaran`**:
```javascript
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

app.post("/api/pendaftaran", async (req, res) => {
  try {
    const { namaLengkap, email, noTelepon, alamat, programKeahlian, tahapPendaftaran } = req.body;
    const newPendaftaran = await prisma.pendaftaran.create({
      data: {
        namaLengkap,
        email,
        noTelepon,
        alamat,
        programKeahlian,
        tahapPendaftaran,
      },
    });
    res.status(201).json({
      success: true,
      data: newPendaftaran,
      message: "Pendaftaran berhasil disimpan!",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Terjadi kesalahan saat menyimpan pendaftaran",
    });
  }
});
```

**GET `/api/ppdb/info`**:
```javascript
app.get("/api/ppdb/info", async (req, res) => {
  try {
    const info = [
      { tahap: "Pendaftaran", mulai: "15 Juli 2027", tutup: "15 Agustus 2027" },
      { tahap: "Seleksi", mulai: "20 Agustus 2027", tutup: "10 September 2027" },
      { tahap: "Biaya", nominal: "Rp 50.000", keterangan: "Tidak dapat dikembalikan" },
    ];
    res.json({ success: true, data: info });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
```

---

## Phase 5: Database & Data Modeling

### 5.1 Prisma Schema (Expanded)
```prisma
// prisma/schema.prisma
generator client {
  provider = "postgresql"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// Registration submissions
model Pendaftaran {
  id          String    @id @default(uuid())
  namaLengkap String
  email       String    @unique
  noTelepon   String
  alamat      String
  programKeahlian String
  asalSekolah String
  status      String    @default("pending")
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

// FAQ entries (static data)
model Faq {
  id        String    @id @default(uuid())
  pertanyaan String
  jawaban    String
  aktif      Boolean   @default(true)
  urutan     Int       @default(0)
  createdAt   DateTime  @default(now())
}

// Keunggulan school
model Keunggulan {
  id        String    @id @default(uuid())
  judul      String
  deskripsi  String
  iconSvg    String    // Store SVG or icon reference
  urutan     Int       @default(0)
  createdAt   DateTime  @default(now())
}
```

### 5.2 Database Connection Testing
```javascript
// test-db.js
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function testConnection() {
  try {
    // Count existing records
    const count = await prisma.pendaftaran.count();
    console.log(`Database connected. Existing records: ${count}`);
  } catch (error) {
    console.error("Database connection failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();
```

---

## Phase 6: Integration & API Connection

### 6.1 Frontend-Backend Communication
The React frontend will fetch data from the Node.js Express API:

```javascript
// useAxios.js or useFetch hook
import { useState } from "react";

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(url)
      .then((response) => response.json())
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [url]);

  return { data, loading, error };
};
```

### 6.2 Example: Fetching PPDB Info
```javascript
// src/components/InformasiPPDB.jsx
import { useFetch } from "../hooks/useFetch";

const InformasiPPDB = () => {
  const { data, loading } = useFetch("/api/ppdb/info");

  if (loading) return <p>Memuat...</p>;
  if (data) {
    return (
      <div>
        {data.map((item) => (
          <div key={item.tahap}>
            <strong>{item.tahap}: </strong>
            {item.mulai} - {item.tutup || item.nominal}
          </div>
        ))}
      </div>
    );
  }
  return null;
};
```

### 6.3 Example: Submitting Registration
```javascript
// src/components/FormulirDaftar.jsx
import { useState } from "react";
import { useFetch } from "../hooks/useFetch";

const FormulirDaftar = () => {
  const [formData, setFormData] = useState({
    namaLengkap: "",
    email: "",
    noTelepon: "",
    alamat: "",
    programKeahlian: "",
    tahapPendaftaran: "",
  });
  const { mutate: submitDaftar } = useFetch("/api/pendaftaran"); // Assuming custom hook with mutate

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await submitDaftar(formData);
    if (result.success) {
      // Show success alert
      setShowAlert(true);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* form fields */}

      <button type="submit" className="btn btn-primary">
        Daftar Sekarang
      </button>
    </form>
  );
};
```

---

## Phase 7: Deployment & Hosting

### 7.1 Frontend Deployment (Vercel)
```
Command:
  npm install -g vercel
  vercel login  (or connect via dashboard)
  vercel --prod
```

**Vercel Configuration (`vercel.json`)**:
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### 7.2 Backend Deployment (Railway / Render)
```
1. Create new project on railway.app
2. Connect GitHub repository
3. Set build command: `npm install`
4. Set run command: `node src/server.js`
5. Add environment variables in dashboard
6. Deploy
```

### 7.3 Domain & SSL
- Configure custom domain (ppdb-binan.usantara.id or similar)
- Enable HTTPS/SSL automatically via Vercel/Railway
- Set up DNS records if needed

### 7.4 Post-Deployment Checklist
- [ ] Homepage loads correctly
- [ ] Navbar mobile menu works
- [ ] FAQ accordion functions
- [ ] CTA button shows success alert
- [ ] API endpoints return expected data
- [ ] Form submission works (if connected to backend)
- [ ] Reduced motion preference respected
- [ ] Focus-visible states visible
- [ ] Color contrast meets WCAG AA (≥4.5:1 for normal text)

---

## Phase 8: Quality Assurance & Testing

### 8.1 Accessibility Audit (WCAG 2.2)
Per the **accessibility skill**, verify:

- [ ] **Perceivable**: Alt text on all images, color contrast ≥4.5:1, skip links
- [ ] **Operable**: Keyboard navigation (Tab through all elements), focus-visible states, target size 24×24px minimum
- [ ] **Understandable**: Page language `<html lang="id">`, consistent navigation, form labels programmatically associated
- [ ] **Robust**: ARIA usage (prefer native elements), valid HTML5, live regions for dynamic content

### 8.2 Manual Testing Checklist
- [ ] **Browser compatibility**: Chrome, Firefox, Edge, Safari
- [ ] **Mobile responsiveness**: iOS and Android devices
- [ ] **Screen reader**: Test with NVDA (Windows) or VoiceOver (Mac)
- [ ] **Keyboard only**: Tab through entire page, activate with Enter/Space
- [ ] **Zoom**: Content usable at 200% zoom
- [ ] **High contrast mode**: Windows High Contrast Mode
- [ ] **Reduced motion**: Test with `prefers-reduced-motion: reduce`

### 8.3 Performance Testing
- [ ] **Lighthouse Accessibility score**: Aim for 90+
- [ ] **Lighthouse Performance**: Aim for 90+
- [ ] **Lighthouse Best Practices**: Aim for 90+
- [ ] **Lighthouse SEO**: Aim for 90+

### 8.4 Cross-Browser Testing
Test the following interactions across browsers:
- Fixed navbar on scroll
- Mobile menu toggle
- FAQ accordion open/close
- Button hover/focus states
- Form input interactions
- CTA success alert

---

## Phase 9: Monitoring & Maintenance

### 9.1 Error Logging
Set up error tracking for the backend:
```javascript
// Middleware for error logging
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({ error: "Internal server error" });
});
```

### 9.2 Analytics (Optional)
- Add simple analytics or Plausible Analytics
- Track page views, popular sections
- Respect cookie consent if needed

### 9.3 Regular Updates
- Prisma schema updates: `npx prisma migrate dev --name <name>`
- Dependencies update: `npm update` or `npm install latest`
- Content updates: Update PPDB info tahunan (2027/2028 → 2028/2029)

---

## 📅 Project Timeline Estimate

| Phase | Estimated Duration | Description |
|-------|-------------------|-------------|
| Phase 1: Setup | 1-2 days | Vite + Tailwind config, basic structure |
| Phase 2: Components | 3-5 days | Migrate all 12 sections to React components |
| Phase 3: Interactivity | 2-3 days | FAQ accordion, mobile menu, CTA, focus states |
| Phase 4: Backend | 3-4 days | Express server, API routes, Prisma ORM |
| Phase 5: Database | 2-3 days | PostgreSQL setup, Prisma schema, migrations |
| Phase 6: Integration | 3-4 days | Frontend ↔ Backend API connection |
| Phase 7: Deployment | 2-3 days | Vercel + Railway config, custom domain |
| Phase 8: QA & Testing | 3-5 days | Accessibility, responsiveness, cross-browser |
| Phase 9: Polish | 1-2 days | Final fixes, documentation, hand-off |

**Total Estimated**: ~20-30 working days (depending on complexity and resource availability)

---

## 📁 File Structure (Target State)

```
ppdb-frontend/
├── index.html          ← Updated with Tailwind build
├── package.json        ← Vite + React + Tailwind dependencies
├── tailwind.config.js  ← Custom color/token config
├── postcss.config.js   ← PostCSS plugins
├── src/
│   ├── main.jsx        ← React entry point
│   ├── App.jsx         ← Root component
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── ProfilSekolah.jsx
│   │   ├── KeunggulanSekolah.jsx
│   │   ├── ProgramKeahlian.jsx
│   │   ├── InformasiPPDB.jsx
│   │   ├── JalurPendaftaran.jsx
│   │   ├── PersyaratanPendaftaran.jsx
│   │   ├── AlurPendaftaran.jsx
│   │   ├── Faq.jsx
│   │   ├── KontakLokasi.jsx
│   │   └── Footer.jsx
│   ├── hooks/
│   │   └── useFetch.js
│   ├── pages/          ← Optional: page-level components
│   └── index.css       ← Tailwind base directives
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── vercel.json         ← Frontend deployment config
├── .env                ← Environment variables (gitignored)
└── README.md           ← Project documentation
```

---

## 🎯 Next Immediate Steps

**Day 1-2**: 
1. Initialize Vite React project in `ppdb-frontend`
2. Set up Tailwind CSS with custom color tokens from planning.md
3. Create `index.html` updated with proper meta and font preconnect

**Day 3-5**:
1. Create component structure based on HTML prototype
2. Migrate design tokens (colors, typography, spacing)
3. Implement responsive layouts for mobile-first

**Day 6-8**:
1. Add FAQ accordion state management
2. Implement mobile menu toggle
3. Add CTA button interactions

Then proceed to Phase 4 (Backend) when ready.

---

**Catatan Penting**: Semua implementasi teknologi (React, Tailwind, Node.js, Express, PostgreSQL) harus dilakukan setelah tahap planning selesai, sesuai instruksi proyek. Dokumen ini adalah rencana untuk fase development selanjutnya.

File ini disimpan di: `C:\Users\Lenovo\OneDrive\Dokumen\Program\hermes\app1\ppdb-frontend\implementation-roadmap.md`