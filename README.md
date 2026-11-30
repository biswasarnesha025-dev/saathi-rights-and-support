# Saathi Rights And Support

Build Saathi — A Voice-First Survivor Support Navigator (Mobile-First Web MVP)

Build a working, lightweight, mobile-first web prototype called "Saathi".

Saathi is a calm, trauma-free, voice-first information and navigation platform that helps women survivors of violence in India—and supportive family members—understand their legal rights, see step-by-step processes, and locate nearby support services without fear, judgment, or bureaucracy.

1. Visual Atmosphere & Trauma-Free UI (Strict Design Rules)

- Palette: Soft warm off-white background (#F8F9F7), calming muted teal (#1F6E6E) primary actions, soft sage/sand borders (#E2E8E4), and high-contrast charcoal text (#1E293B).

- Strictly NO alarming bright reds, sirens, or aggressive warning popups—even on emergency or Quick Exit buttons (use deep slate or muted terracotta).

- Always visible top bar: Language Switcher (हिंदी | Hinglish | English — default Hindi), "Clear Session", and "Quick Exit" (instantly switches to an in-app neutral weather/news screen and wipes all temporary in-memory state, while honestly noting it does not erase browser history).

- Home screen message: "आप यहाँ सुरक्षित हैं। अपनी सुविधा और हालात के अनुसार जानकारी देख सकती हैं। आपको अपना नाम, फ़ोन नंबर या घटना का विवरण बताने की कोई ज़रूरत नहीं है।"

2. Core Principles & Privacy Guardrails

- No login, no account, no name/ID required, no storage of voice or chat logs.

- Survivor agency first: never pressure a user to file a police report or follow a rigid sequence; allow exploring any pathway independently.

- Clearly distinguish official national helplines (112, 181, 1098, 15100) and verified government landmarks from demonstration directory entries.

3. Step-by-Step User Journey (Exact Flow)

Entry (Voice, Type, or Tap):

- On the Home screen, offer three equal entry modes: "बोलकर शुरू करें (Speak)", "लिखकर बताएं (Type instead)", and "विकल्प चुनें (Choose by tapping)".

- Voice Engine: Wire Web Speech API (`hi-IN` / `en-IN`) when permitted, AND include 4 clickable "उदाहरण आवाज़ सुनें / Test Voice" chips right in the voice panel (e.g., "मुझे मेडिकल मदद चाहिए", "पुलिस FIR की जानकारी", "मुफ्त वकील चाहिए", "मुझे समझ नहीं आ रहा कहाँ जाऊँ") so evaluators can test voice routing seamlessly even if iframe mic permissions are blocked.

- CRITICAL ROUTING RULE: Regardless of whether the user speaks, types, or taps on the Home screen, ALWAYS route them first through Step 1 and Step 2 before showing final results so safety and context are never skipped (while remembering any category/location they already spoke!).

Step 1 — Who is this for? (Always 2 clear options):

- Ask: "यह जानकारी आपके लिए है या आप किसी अपने की मदद कर रहे हैं?"

- Option A: "मेरे लिए (For myself)" — uses warm, direct second-person language.

- Option B: "किसी अपने के लिए (For someone I care about)" — activates Family Mode: skips incident questions, never makes decisions on the survivor's behalf, and adds a supportive "परिवार के रूप में कैसे साथ दें" card (listen without blame, do not confront the accused alone, preserve medical papers/messages safely, let her set the pace).

Step 2 — Immediate Safety Check:

- Ask: "क्या अभी तुरंत मदद या सुरक्षा की ज़रूरत है?"

- "हाँ, अभी मदद चाहिए": Displays user-initiated one-tap call cards for 112 (Emergency), 181 (Women Helpline), and 1098 (Child Helpline). Never auto-dial.

- "अभी नहीं, मुझे जानकारी देखनी है": Proceeds to Step 3.

Step 3 — Choose Support Pathway (7 Distinct Interactive Cards):

Display 7 large cards that the user can explore in any order:

1. "चिकित्सा सहायता (Medical Support)"

2. "वन स्टॉप सेंटर / किसी से बात करना (Sakhi One Stop Centre & Counselling)"

3. "पुलिस की जानकारी (Police & FIR Rights)"

4. "मुफ्त कानूनी सहायता (Free Legal Aid — DLSA)"

5. "मुआवजे की जानकारी (Victim Compensation)"

6. "सुरक्षित आश्रय (Shelter & Safe Stay)"

7. "मुझे समझ नहीं आ रहा कहाँ जाऊँ (I Am Not Sure — Start Here)"

Step 4 — Privacy-First Location (Optional GPS + District/Area Selector):

- Explain clearly: "आपकी लोकेशन सेव नहीं की जाती। नज़दीकी केंद्र देखने के लिए अपनी लोकेशन इस्तेमाल करें या जिला चुनें।"

- Offer two choices:

  1. "मेरी वर्तमान लोकेशन का उपयोग करें (Use Current GPS Location)" — uses browser Geolocation API (with graceful fallback if denied) to calculate approximate distance (e.g., "लगभग 2.4 किमी दूर") and open exact Google Maps directions from the user's current coordinates.

  2. Manual District & Area selector (Demo includes Prayagraj with Civil Lines, Phaphamau, Naini, Jhunsi; and Lucknow with Kaiserbagh, Gomti Nagar, Alambagh).

4. Deep, Category-Specific Results & Complete Process Engine (Step 5)

When the user reaches Results, DO NOT show generic repeated text. Render tailored local facilities, exact Google Maps links (`https://www.google.com/maps/search/?api=1&query=...`), a working "सुनें (Read Aloud)" Hindi TTS button (`window.speechSynthesis`), and a structured 4-part Hindi guide specific to the selected category:

A. If "चिकित्सा सहायता (Medical Support)" is chosen:

- Nearby Facilities: District Women's Hospital / Govt Medical College (Prayagraj: Dufferin Hospital / SRN Hospital; Lucknow: Queen Mary's Hospital / Balrampur Hospital) + 108 Ambulance.

- Reassuring Medical Clearance Note: "घबराइए मत—किसी भी सरकारी या निजी अस्पताल में आपका प्राथमिक इलाज और मेडिको-लीगल जांच (MLC) पूरी तरह मुफ़्त है।"

- What You Get & Timeline: Free emergency treatment, forensic/MLC documentation, pregnancy/infection prevention care, and psychological first aid. Emphasize that medical examination is most effective within 24–72 hours, though treatment can be sought at any time.

- Step-by-Step Process: (1) Go directly to the emergency/gynaecology desk; (2) NO police FIR is required before receiving treatment (under BNSS / Supreme Court rules); (3) Ask for a free copy of your MLC report.

- What If They Refuse?: Refusing emergency medical care to a survivor is a punishable offence. Call 181 or 112 immediately from the hospital desk or go to the nearest Sakhi One Stop Centre.

B. If "वन स्टॉप सेंटर (Sakhi OSC)" OR "मुझे समझ नहीं आ रहा (I Am Not Sure)" is chosen:

- Nearby Facilities: Sakhi One Stop Centre (Prayagraj / Lucknow) + 181 Women Helpline (24x7).

- Why Go Here & How It Works: "अगर आपको समझ नहीं आ रहा कि पहले कहाँ जाएं, तो सखी वन स्टॉप सेंटर सबसे सही जगह है। यहाँ एक ही छत के नीचे पुलिस सहायता, डॉक्टर, काउंसलिंग, मुफ्त वकील और 5 दिन तक सुरक्षित रहने की सुविधा मिलती है।"

- Step-by-Step Process: Walk in or call 181 → meet a female case worker privately → choose only the services you want without pressure.

- What If They Refuse or Are Full?: Contact DLSA (15100) or Women Helpline 181 directly to escalate to the District Probation Officer (DPO).

C. If "पुलिस की जानकारी (Police & FIR)" is chosen:

- Nearby Facilities: Mahila Thana (Prayagraj: Mahila Thana, Civil Lines; Lucknow: Mahila Thana, Kaiserbagh) + 112.

- Rights & Process: Right to file a **Zero FIR** at ANY police station regardless of where the incident happened; right to have a woman officer record the statement in a private space; right to receive a **free copy of the FIR** immediately.

- What If Police Refuse to File an FIR?: (1) Ask for the refusal in writing; (2) Send the written complaint by post/in person to the Superintendent of Police (SP / DCP) under BNSS; (3) Approach the Judicial Magistrate or DLSA free legal aid lawyer to get the FIR registered.

D. If "मुफ्त कानूनी सहायता (Free Legal Aid — DLSA)" is chosen:

- Nearby Facilities: District Legal Services Authority — DLSA (Prayagraj: District Court Campus, Kachahari; Lucknow: District Court Campus) + NALSA Helpline 15100.

- Process & Entitlement: Every woman is legally entitled to a 100% free government advocate regardless of income. Visit the DLSA front office or call 15100 to get a lawyer assigned for FIR follow-up, bail opposition, and trial.

- What If Unavailable?: Contact State Legal Services Authority (SLSA) or the Sakhi One Stop Centre legal counsellor.

E. If "मुआवजे की जानकारी (Victim Compensation)" is chosen:

- Nearby Facilities: DLSA Victim Compensation Cell & District Probation Office (Prayagraj / Lucknow).

- How Money Is Provided & Timeline: Explain financial relief under **BNSS Section 396 / UP Rani Laxmi Bai Mahila Samman Kosh** (interim financial support can be granted after FIR/preliminary verification for medical and rehabilitation needs, without waiting years for the final court verdict).

- Documents Checklist: Copy of FIR/GD entry, medical/MLC report, bank passbook copy, and basic ID (DLSA paralegals help prepare the application for free).

- What If Delayed or Rejected?: File a review application with the State Legal Services Authority (SLSA) through your DLSA lawyer.

F. If "सुरक्षित आश्रय (Shelter)" is chosen:

- Nearby Facilities: Sakhi One Stop Centre (up to 5 days emergency stay) and Swadhar Greh / Shakti Sadan (long-term safe accommodation for women and young children).

- Process & Safety: Confidential address protection, food, clothing, and skill/counselling support without disclosing location to family or accused.

- What If Full?: Helpline 181 coordinates immediate transfer to the nearest district Shakti Sadan.

5. Multilingual Support & Clean Architecture

- Implement full UI and content translations across **हिंदी (Hindi)**, **Hinglish**, and **English** using a clean structured JSON dictionary so switching languages updates every screen and card instantly.

- Label demo phone numbers/addresses clearly as "Verified Govt Helpline" (for 112, 181, 1098, 15100) vs "District Directory (Prototype Data)" so the app remains 100% honest and trustworthy.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://saathi-rights-and-support.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/441f4a6b-18ab-525a-a36e-05ebce4e507a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
