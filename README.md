
# DigiSaathi – Digital & UPI Safety Academy

DigiSaathi is a beginner-friendly digital literacy and online safety learning platform. It is designed to help users understand smartphones, digital payments, online banking safety, WhatsApp privacy and common online scams.

## Project Objectives

- Improve digital literacy.
- Teach safe use of UPI and digital payments.
- Help users identify suspicious messages and online scams.
- Provide learning materials in English, Kannada and Hindi.
- Support users with accessible fonts and voice assistance.
- Provide interactive practice activities in a safe simulation environment.

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Data Storage
- JSON-based local database

### Security
- bcryptjs password hashing
- Express sessions
- CSRF protection
- Helmet security headers
- Rate limiting

## Main Features

1. User registration and login.
2. Dashboard and learning progress.
3. Digital literacy lessons.
4. English, Kannada and Hindi language support.
5. Font size adjustment.
6. High contrast accessibility mode.
7. Read aloud and voice navigation.
8. UPI payment practice simulator.
9. Online scam message checker.
10. WhatsApp safety practice.
11. Video tutorial resources.
12. Educational chatbot.
13. Trusted family contacts.
14. Learning certificate.

## Project Structure

```text
DigiSaathi/
├── server.js
├── package.json
├── .env
├── .env.example
├── .gitignore
├── data/
│   └── db.json
└── public/
    ├── index.html
    ├── login.html
    ├── register.html
    ├── dashboard.html
    ├── lessons.html
    ├── lesson.html
    ├── upi-simulator.html
    ├── scam-checker.html
    ├── whatsapp-lab.html
    ├── videos.html
    ├── chatbot.html
    ├── family.html
    ├── certificate.html
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── app.js
    │   ├── auth.js
    │   ├── dashboard.js
    │   ├── lessons.js
    │   ├── lesson.js
    │   ├── accessibility.js
    │   ├── voice.js
    │   ├── upi.js
    │   ├── scam.js
    │   ├── whatsapp.js
    │   ├── chatbot.js
    │   ├── family.js
    │   └── certificate.js
    ├── locales/
    │   ├── en.json
    │   ├── kn.json
    │   └── hi.json
    └── images/
```

## Installation

### Step 1: Install Node.js

Install a current supported Node.js LTS version.

Check that Node.js and npm are installed:

```bash
node -v
npm -v
```

### Step 2: Open the project

Open the DigiSaathi folder in Visual Studio Code.

### Step 3: Install dependencies

Open the VS Code terminal and run:

```bash
npm install
```

### Step 4: Configure environment variables

Open `.env` and configure:

```env
PORT=5000
NODE_ENV=development
SESSION_SECRET=your_generated_random_secret
```

Generate a random session secret with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### Step 5: Start the application

Run:

```bash
npm run dev
```

Alternatively:

```bash
npm start
```

### Step 6: Open DigiSaathi

Visit:

http://localhost:5000

## Safety Notice

**SIMULATION ENVIRONMENT**

The UPI and messaging practice features are educational demonstrations only.

- Never enter a real bank PIN.
- Never share a real OTP.
- Never enter real banking passwords.
- Never enter Aadhaar or other sensitive personal information.
- The demo wallet does not connect to a real bank or payment service.

## Supported Languages

- English
- Kannada
- Hindi

## Future Enhancements

- More regional language support.
- Additional interactive learning modules.
- Improved learning progress synchronization.
- More accessibility features.
- Additional educational video resources.

## Developer Notes

This project is intended for educational and demonstration purposes. Do not deploy it publicly without reviewing production security, session storage, database protection, HTTPS configuration and privacy requirements.
