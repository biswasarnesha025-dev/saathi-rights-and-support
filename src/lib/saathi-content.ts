// Saathi content dictionary: every visible string in three languages.
export type Lang = "hi" | "hg" | "en";
export type T = Record<Lang, string>;
export type CategoryId = "medical" | "osc" | "police" | "legal" | "compensation" | "shelter" | "unsure";
export type DistrictId = "prayagraj" | "lucknow";

export const ui = {
  appTagline: { hi: "सुरक्षित जानकारी, आपकी गति से", hg: "Surakshit jaankari, aapki gati se", en: "Safe information, at your pace" },
  clear: { hi: "सत्र साफ़ करें", hg: "Session clear karein", en: "Clear Session" },
  exit: { hi: "तुरंत बाहर", hg: "Quick Exit", en: "Quick Exit" },
  homeMsg: {
    hi: "आप यहाँ सुरक्षित हैं। अपनी सुविधा और हालात के अनुसार जानकारी देख सकती हैं। आपको अपना नाम, फ़ोन नंबर या घटना का विवरण बताने की कोई ज़रूरत नहीं है।",
    hg: "Aap yahan surakshit hain. Apni suvidha aur haalat ke anusaar jaankari dekh sakti hain. Aapko apna naam, phone number ya ghatna ka vivaran batane ki koi zaroorat nahi hai.",
    en: "You are safe here. You can explore information at your own comfort and pace. You do not need to share your name, phone number or any details of what happened.",
  },
  privacy: {
    hi: "कोई लॉगिन नहीं • कोई रिकॉर्डिंग सेव नहीं • कुछ भी स्टोर नहीं होता",
    hg: "Koi login nahi • Koi recording save nahi • Kuch bhi store nahi hota",
    en: "No login • No recordings saved • Nothing is stored",
  },
  speak: { hi: "बोलकर शुरू करें", hg: "Bolkar shuru karein", en: "Speak" },
  type: { hi: "लिखकर बताएं", hg: "Likhkar batayein", en: "Type instead" },
  tap: { hi: "विकल्प चुनें", hg: "Vikalp chunein", en: "Choose by tapping" },
  listen: { hi: "माइक शुरू करें", hg: "Mic shuru karein", en: "Start microphone" },
  listening: { hi: "सुन रहे हैं… बोलिए", hg: "Sun rahe hain… boliye", en: "Listening… please speak" },
  micBlocked: {
    hi: "माइक उपलब्ध नहीं है। नीचे दिए उदाहरण चुनें या लिखकर बताएं।",
    hg: "Mic available nahi hai. Neeche diye udaharan chunein ya likhkar batayein.",
    en: "Microphone isn't available here. Try a sample below or type instead.",
  },
  testVoice: { hi: "उदाहरण आवाज़ सुनें", hg: "Test Voice", en: "Test Voice samples" },
  heard: { hi: "हमने सुना", hg: "Humne suna", en: "We heard" },
  typePh: { hi: "जैसे: मुझे लखनऊ में मुफ्त वकील चाहिए", hg: "Jaise: mujhe Lucknow mein free vakeel chahiye", en: "e.g. I need a free lawyer in Lucknow" },
  continue: { hi: "आगे बढ़ें", hg: "Aage badhein", en: "Continue" },
  back: { hi: "पीछे", hg: "Peeche", en: "Back" },
  step: { hi: "चरण", hg: "Step", en: "Step" },
  remembered: { hi: "हमने याद रखा", hg: "Humne yaad rakha", en: "We remembered" },
  whoQ: {
    hi: "यह जानकारी आपके लिए है या आप किसी अपने की मदद कर रहे हैं?",
    hg: "Yeh jaankari aapke liye hai ya aap kisi apne ki madad kar rahe hain?",
    en: "Is this information for you, or are you helping someone you care about?",
  },
  forMe: { hi: "मेरे लिए", hg: "Mere liye", en: "For myself" },
  forOther: { hi: "किसी अपने के लिए", hg: "Kisi apne ke liye", en: "For someone I care about" },
  safetyQ: { hi: "क्या अभी तुरंत मदद या सुरक्षा की ज़रूरत है?", hg: "Kya abhi turant madad ya suraksha ki zaroorat hai?", en: "Do you need immediate help or safety right now?" },
  safetyQFamily: { hi: "क्या उन्हें अभी तुरंत मदद या सुरक्षा की ज़रूरत है?", hg: "Kya unhe abhi turant madad ya suraksha ki zaroorat hai?", en: "Does she need immediate help or safety right now?" },
  yesNow: { hi: "हाँ, अभी मदद चाहिए", hg: "Haan, abhi madad chahiye", en: "Yes, I need help now" },
  notNow: { hi: "अभी नहीं, मुझे जानकारी देखनी है", hg: "Abhi nahi, mujhe jaankari dekhni hai", en: "Not now, I want to see information" },
  callNote: {
    hi: "कॉल तभी होगी जब आप खुद बटन दबाएंगी। हम अपने आप कभी कॉल नहीं करते।",
    hg: "Call tabhi hogi jab aap khud button dabayengi. Hum apne aap kabhi call nahi karte.",
    en: "A call only starts when you tap. We never dial automatically.",
  },
  continueInfo: { hi: "जानकारी भी देखें", hg: "Jaankari bhi dekhein", en: "Also see information" },
  pathQ: { hi: "आप किस बारे में जानना चाहती हैं?", hg: "Aap kis baare mein jaanna chahti hain?", en: "What would you like to explore?" },
  pathQFamily: { hi: "आप किस बारे में जानना चाहते हैं?", hg: "Aap kis baare mein jaanna chahte hain?", en: "What would you like to explore?" },
  pathHint: { hi: "किसी भी क्रम में देखें — कोई तय रास्ता नहीं है।", hg: "Kisi bhi kram mein dekhein — koi tay raasta nahi hai.", en: "Explore in any order — there is no fixed path." },
  locQ: { hi: "आपके पास के केंद्र", hg: "Aapke paas ke kendra", en: "Centres near you" },
  locNote: {
    hi: "आपकी लोकेशन सेव नहीं की जाती। नज़दीकी केंद्र देखने के लिए अपनी लोकेशन इस्तेमाल करें या जिला चुनें।",
    hg: "Aapki location save nahi ki jaati. Nazdeeki kendra dekhne ke liye apni location istemaal karein ya zila chunein.",
    en: "Your location is never saved. Use your location or choose a district to see nearby centres.",
  },
  useGps: { hi: "मेरी वर्तमान लोकेशन का उपयोग करें", hg: "Meri current location use karein", en: "Use Current GPS Location" },
  gpsLoading: { hi: "लोकेशन ली जा रही है…", hg: "Location li ja rahi hai…", en: "Getting location…" },
  gpsDenied: {
    hi: "लोकेशन नहीं मिल सकी। कोई बात नहीं — नीचे से जिला चुनें।",
    hg: "Location nahi mil saki. Koi baat nahi — neeche se zila chunein.",
    en: "Couldn't get your location. That's okay — choose a district below.",
  },
  or: { hi: "या", hg: "ya", en: "or" },
  district: { hi: "जिला", hg: "Zila", en: "District" },
  area: { hi: "इलाका (वैकल्पिक)", hg: "Ilaaka (optional)", en: "Area (optional)" },
  anyArea: { hi: "पूरा जिला", hg: "Poora zila", en: "Whole district" },
  showResults: { hi: "जानकारी देखें", hg: "Jaankari dekhein", en: "Show information" },
  nearby: { hi: "नज़दीकी सहायता", hg: "Nazdeeki sahayata", en: "Nearby support" },
  verified: { hi: "सत्यापित सरकारी हेल्पलाइन", hg: "Verified Govt Helpline", en: "Verified Govt Helpline" },
  demo: { hi: "जिला निर्देशिका (प्रोटोटाइप डेटा)", hg: "District Directory (Prototype Data)", en: "District Directory (Prototype Data)" },
  demoNote: {
    hi: "जिला केंद्रों के नाम असली सरकारी स्थान हैं, पर पता व समय प्रोटोटाइप डेटा है — जाने से पहले 181 पर पुष्टि करें।",
    hg: "Zila kendron ke naam asli sarkari sthaan hain, par pata va samay prototype data hai — jaane se pehle 181 par confirm karein.",
    en: "District centre names are real government landmarks, but addresses and timings are prototype data — confirm with 181 before going.",
  },
  call: { hi: "कॉल करें", hg: "Call karein", en: "Call" },
  directions: { hi: "रास्ता देखें", hg: "Raasta dekhein", en: "Directions" },
  map: { hi: "मैप पर देखें", hg: "Map par dekhein", en: "View on map" },
  away: { hi: "किमी दूर", hg: "km door", en: "km away" },
  approx: { hi: "लगभग", hg: "Lagbhag", en: "About" },
  readAloud: { hi: "सुनें", hg: "Sunein", en: "Read Aloud" },
  stop: { hi: "रोकें", hg: "Rokein", en: "Stop" },
  hGet: { hi: "क्या मिलेगा", hg: "Kya milega", en: "What you get" },
  hWhy: { hi: "यहाँ क्यों जाएं", hg: "Yahan kyun jaayein", en: "Why go here" },
  hRights: { hi: "आपके अधिकार", hg: "Aapke adhikaar", en: "Your rights" },
  hSteps: { hi: "कदम-दर-कदम प्रक्रिया", hg: "Step-by-step process", en: "Step-by-step process" },
  hMore: { hi: "ज़रूरी बातें", hg: "Zaroori baatein", en: "Good to know" },
  hRefuse: { hi: "अगर मना करें तो?", hg: "Agar mana karein to?", en: "What if they refuse?" },
  otherPaths: { hi: "दूसरी जानकारी देखें", hg: "Doosri jaankari dekhein", en: "Explore another pathway" },
  changeLoc: { hi: "लोकेशन बदलें", hg: "Location badlein", en: "Change location" },
  familyTitle: { hi: "परिवार के रूप में कैसे साथ दें", hg: "Parivaar ke roop mein kaise saath dein", en: "How to support her as family" },
  familyIntro: {
    hi: "आप उनके साथ हैं — यह बहुत मायने रखता है। फ़ैसले उन्हीं के होंगे।",
    hg: "Aap unke saath hain — yeh bahut maayne rakhta hai. Faisle unhi ke honge.",
    en: "You being there matters deeply. The decisions remain hers.",
  },
  familyTips: [
    { hi: "बिना दोष दिए ध्यान से सुनें।", hg: "Bina dosh diye dhyaan se sunein.", en: "Listen without blame." },
    { hi: "आरोपी से अकेले सामना न करें।", hg: "Aaropi se akele saamna na karein.", en: "Do not confront the accused alone." },
    { hi: "मेडिकल कागज़ और मैसेज सुरक्षित रखें।", hg: "Medical kaagaz aur messages surakshit rakhein.", en: "Keep medical papers and messages safely preserved." },
    { hi: "उन्हें अपनी गति तय करने दें।", hg: "Unhe apni gati tay karne dein.", en: "Let her set the pace." },
  ],
  selfIntro: { hi: "यह जानकारी आपके लिए है। आप जो चाहें, जब चाहें, वही कदम चुनें।", hg: "Yeh jaankari aapke liye hai. Aap jo chahein, jab chahein, wahi kadam chunein.", en: "This is for you. Choose only the steps you want, when you want." },
  familyResultIntro: { hi: "यह जानकारी उनके साथ साझा करें — कौन-सा कदम उठाना है, यह वही तय करें।", hg: "Yeh jaankari unke saath share karein — kaunsa kadam uthana hai, yeh wahi tay karein.", en: "Share this with her — she decides which step to take." },
  exitTitle: { hi: "आज का मौसम", hg: "Aaj ka mausam", en: "Today's weather" },
  exitNote: {
    hi: "ऐप की सारी अस्थायी जानकारी मिटा दी गई है। ध्यान दें: इससे ब्राउज़र हिस्ट्री नहीं मिटती।",
    hg: "App ki saari temporary jaankari mita di gayi hai. Dhyaan dein: isse browser history nahi mitti.",
    en: "All temporary app data has been wiped. Note: this does not erase your browser history.",
  },
  exitBack: { hi: "होम", hg: "Home", en: "Home" },
  noMatch: { hi: "कोई बात नहीं — अगले कदमों में आप चुन सकती हैं।", hg: "Koi baat nahi — agle kadmon mein aap chun sakti hain.", en: "That's okay — you can choose in the next steps." },
} satisfies Record<string, T | T[]>;

export const helplines = [
  { num: "112", label: { hi: "आपातकालीन सेवा", hg: "Emergency", en: "Emergency" } },
  { num: "181", label: { hi: "महिला हेल्पलाइन (24x7)", hg: "Women Helpline (24x7)", en: "Women Helpline (24x7)" } },
  { num: "1098", label: { hi: "चाइल्ड हेल्पलाइन", hg: "Child Helpline", en: "Child Helpline" } },
  { num: "15100", label: { hi: "मुफ्त कानूनी सहायता (NALSA)", hg: "Free Legal Aid (NALSA)", en: "Free Legal Aid (NALSA)" } },
  { num: "108", label: { hi: "एम्बुलेंस", hg: "Ambulance", en: "Ambulance" } },
] as const;

export const categories: { id: CategoryId; icon: string; title: T; sub: T }[] = [
  { id: "medical", icon: "🩺", title: { hi: "चिकित्सा सहायता", hg: "Medical sahayata", en: "Medical Support" }, sub: { hi: "मुफ्त इलाज और जांच", hg: "Free ilaaj aur jaanch", en: "Free treatment & examination" } },
  { id: "osc", icon: "🤝", title: { hi: "वन स्टॉप सेंटर / किसी से बात करना", hg: "One Stop Centre / kisi se baat karna", en: "Sakhi One Stop Centre & Counselling" }, sub: { hi: "एक ही छत के नीचे सब मदद", hg: "Ek hi chhat ke neeche sab madad", en: "All help under one roof" } },
  { id: "police", icon: "📄", title: { hi: "पुलिस की जानकारी", hg: "Police ki jaankari", en: "Police & FIR Rights" }, sub: { hi: "FIR के आपके अधिकार", hg: "FIR ke aapke adhikaar", en: "Your rights around FIR" } },
  { id: "legal", icon: "⚖️", title: { hi: "मुफ्त कानूनी सहायता", hg: "Free kanooni sahayata", en: "Free Legal Aid — DLSA" }, sub: { hi: "सरकारी वकील, बिना खर्च", hg: "Sarkari vakeel, bina kharch", en: "Government lawyer at no cost" } },
  { id: "compensation", icon: "🌱", title: { hi: "मुआवजे की जानकारी", hg: "Muaavze ki jaankari", en: "Victim Compensation" }, sub: { hi: "आर्थिक सहायता कैसे मिले", hg: "Aarthik sahayata kaise mile", en: "How financial relief works" } },
  { id: "shelter", icon: "🏠", title: { hi: "सुरक्षित आश्रय", hg: "Surakshit aashray", en: "Shelter & Safe Stay" }, sub: { hi: "रहने की गोपनीय जगह", hg: "Rehne ki gopniya jagah", en: "Confidential place to stay" } },
  { id: "unsure", icon: "🧭", title: { hi: "मुझे समझ नहीं आ रहा कहाँ जाऊँ", hg: "Mujhe samajh nahi aa raha kahan jaaun", en: "I Am Not Sure — Start Here" }, sub: { hi: "यहाँ से शुरू करें", hg: "Yahan se shuru karein", en: "Begin here" } },
];

export const voiceSamples: T[] = [
  { hi: "मुझे मेडिकल मदद चाहिए", hg: "Mujhe medical madad chahiye", en: "I need medical help" },
  { hi: "पुलिस FIR की जानकारी", hg: "Police FIR ki jaankari", en: "Information about police FIR" },
  { hi: "मुफ्त वकील चाहिए", hg: "Free vakeel chahiye", en: "I need a free lawyer" },
  { hi: "मुझे समझ नहीं आ रहा कहाँ जाऊँ", hg: "Mujhe samajh nahi aa raha kahan jaaun", en: "I don't know where to go" },
];

const kw: [CategoryId, string[]][] = [
  ["medical", ["मेडिकल", "डॉक्टर", "अस्पताल", "इलाज", "चोट", "medical", "doctor", "hospital", "ilaaj", "injur", "hurt"]],
  ["police", ["पुलिस", "fir", "एफआईआर", "थाना", "रिपोर्ट", "police", "thana", "report"]],
  ["compensation", ["मुआवज", "पैसा", "आर्थिक", "compensation", "muaav", "paisa", "money", "financial"]],
  ["legal", ["वकील", "कानूनी", "कोर्ट", "lawyer", "vakeel", "vakil", "legal", "court", "kanooni"]],
  ["shelter", ["आश्रय", "रहने", "घर", "shelter", "stay", "rehne", "aashray", "safe place"]],
  ["osc", ["वन स्टॉप", "सखी", "काउंसल", "बात कर", "one stop", "sakhi", "counsel", "talk"]],
  ["unsure", ["समझ नहीं", "कहाँ जाऊँ", "पता नहीं", "samajh nahi", "kahan jaa", "not sure", "don't know", "where to go"]],
];
const dkw: [DistrictId, string[]][] = [
  ["prayagraj", ["प्रयागराज", "इलाहाबाद", "prayagraj", "allahabad"]],
  ["lucknow", ["लखनऊ", "lucknow"]],
];
export function parseIntent(text: string): { category?: CategoryId; district?: DistrictId } {
  const t = text.toLowerCase();
  const out: { category?: CategoryId; district?: DistrictId } = {};
  const c = kw.find(([, ws]) => ws.some((w) => t.includes(w)));
  if (c) out.category = c[0];
  const d = dkw.find(([, ws]) => ws.some((w) => t.includes(w)));
  if (d) out.district = d[0];
  return out;
}

export const districts: Record<DistrictId, { name: T; areas: { id: string; name: T; lat: number; lng: number }[]; lat: number; lng: number }> = {
  prayagraj: {
    name: { hi: "प्रयागराज", hg: "Prayagraj", en: "Prayagraj" }, lat: 25.4358, lng: 81.8463,
    areas: [
      { id: "civil", name: { hi: "सिविल लाइंस", hg: "Civil Lines", en: "Civil Lines" }, lat: 25.4530, lng: 81.835 },
      { id: "phaphamau", name: { hi: "फाफामऊ", hg: "Phaphamau", en: "Phaphamau" }, lat: 25.526, lng: 81.86 },
      { id: "naini", name: { hi: "नैनी", hg: "Naini", en: "Naini" }, lat: 25.387, lng: 81.872 },
      { id: "jhunsi", name: { hi: "झूंसी", hg: "Jhunsi", en: "Jhunsi" }, lat: 25.435, lng: 81.905 },
    ],
  },
  lucknow: {
    name: { hi: "लखनऊ", hg: "Lucknow", en: "Lucknow" }, lat: 26.8467, lng: 80.9462,
    areas: [
      { id: "kaiserbagh", name: { hi: "कैसरबाग", hg: "Kaiserbagh", en: "Kaiserbagh" }, lat: 26.856, lng: 80.93 },
      { id: "gomti", name: { hi: "गोमती नगर", hg: "Gomti Nagar", en: "Gomti Nagar" }, lat: 26.85, lng: 81.0 },
      { id: "alambagh", name: { hi: "आलमबाग", hg: "Alambagh", en: "Alambagh" }, lat: 26.813, lng: 80.903 },
    ],
  },
};

export type Facility = { name: T; addr: T; query: string; lat: number; lng: number; cats: CategoryId[] };
const OSC_CATS: CategoryId[] = ["osc", "unsure", "shelter"];
export const facilities: Record<DistrictId, Facility[]> = {
  prayagraj: [
    { name: { hi: "डफरिन अस्पताल (जिला महिला अस्पताल)", hg: "Dufferin Hospital (Zila Mahila Aspatal)", en: "Dufferin Hospital (District Women's Hospital)" }, addr: { hi: "चौक, प्रयागराज", hg: "Chowk, Prayagraj", en: "Chowk, Prayagraj" }, query: "Dufferin Hospital Prayagraj", lat: 25.4425, lng: 81.834, cats: ["medical"] },
    { name: { hi: "SRN अस्पताल (मोतीलाल नेहरू मेडिकल कॉलेज)", hg: "SRN Hospital (MLN Medical College)", en: "SRN Hospital (MLN Medical College)" }, addr: { hi: "बाई का बाग, प्रयागराज", hg: "Bai Ka Bagh, Prayagraj", en: "Bai Ka Bagh, Prayagraj" }, query: "SRN Hospital Prayagraj", lat: 25.4485, lng: 81.837, cats: ["medical"] },
    { name: { hi: "सखी वन स्टॉप सेंटर, प्रयागराज", hg: "Sakhi One Stop Centre, Prayagraj", en: "Sakhi One Stop Centre, Prayagraj" }, addr: { hi: "प्रयागराज (24x7)", hg: "Prayagraj (24x7)", en: "Prayagraj (24x7)" }, query: "One Stop Centre Prayagraj", lat: 25.446, lng: 81.836, cats: OSC_CATS },
    { name: { hi: "महिला थाना, सिविल लाइंस", hg: "Mahila Thana, Civil Lines", en: "Mahila Thana, Civil Lines" }, addr: { hi: "सिविल लाइंस, प्रयागराज", hg: "Civil Lines, Prayagraj", en: "Civil Lines, Prayagraj" }, query: "Mahila Thana Civil Lines Prayagraj", lat: 25.452, lng: 81.833, cats: ["police"] },
    { name: { hi: "जिला विधिक सेवा प्राधिकरण (DLSA)", hg: "District Legal Services Authority (DLSA)", en: "District Legal Services Authority (DLSA)" }, addr: { hi: "जिला न्यायालय परिसर, कचहरी, प्रयागराज", hg: "District Court Campus, Kachahari, Prayagraj", en: "District Court Campus, Kachahari, Prayagraj" }, query: "District Legal Services Authority Prayagraj", lat: 25.458, lng: 81.837, cats: ["legal", "compensation"] },
    { name: { hi: "जिला प्रोबेशन कार्यालय", hg: "District Probation Office", en: "District Probation Office" }, addr: { hi: "कलेक्ट्रेट, प्रयागराज", hg: "Collectorate, Prayagraj", en: "Collectorate, Prayagraj" }, query: "District Probation Office Prayagraj", lat: 25.457, lng: 81.838, cats: ["compensation"] },
    { name: { hi: "स्वाधार गृह / शक्ति सदन", hg: "Swadhar Greh / Shakti Sadan", en: "Swadhar Greh / Shakti Sadan" }, addr: { hi: "पता गोपनीय — 181 से संपर्क करें", hg: "Pata gopniya — 181 se sampark karein", en: "Address confidential — reach via 181" }, query: "Swadhar Greh Prayagraj", lat: 25.43, lng: 81.86, cats: ["shelter"] },
  ],
  lucknow: [
    { name: { hi: "क्वीन मैरी अस्पताल (KGMU)", hg: "Queen Mary's Hospital (KGMU)", en: "Queen Mary's Hospital (KGMU)" }, addr: { hi: "चौक, लखनऊ", hg: "Chowk, Lucknow", en: "Chowk, Lucknow" }, query: "Queen Mary's Hospital Lucknow", lat: 26.869, lng: 80.916, cats: ["medical"] },
    { name: { hi: "बलरामपुर अस्पताल", hg: "Balrampur Hospital", en: "Balrampur Hospital" }, addr: { hi: "गोलागंज, लखनऊ", hg: "Golaganj, Lucknow", en: "Golaganj, Lucknow" }, query: "Balrampur Hospital Lucknow", lat: 26.862, lng: 80.92, cats: ["medical"] },
    { name: { hi: "सखी वन स्टॉप सेंटर, लखनऊ", hg: "Sakhi One Stop Centre, Lucknow", en: "Sakhi One Stop Centre, Lucknow" }, addr: { hi: "लखनऊ (24x7)", hg: "Lucknow (24x7)", en: "Lucknow (24x7)" }, query: "One Stop Centre Lucknow", lat: 26.856, lng: 80.942, cats: OSC_CATS },
    { name: { hi: "महिला थाना, कैसरबाग", hg: "Mahila Thana, Kaiserbagh", en: "Mahila Thana, Kaiserbagh" }, addr: { hi: "कैसरबाग, लखनऊ", hg: "Kaiserbagh, Lucknow", en: "Kaiserbagh, Lucknow" }, query: "Mahila Thana Kaiserbagh Lucknow", lat: 26.855, lng: 80.929, cats: ["police"] },
    { name: { hi: "जिला विधिक सेवा प्राधिकरण (DLSA)", hg: "District Legal Services Authority (DLSA)", en: "District Legal Services Authority (DLSA)" }, addr: { hi: "जिला न्यायालय परिसर, लखनऊ", hg: "District Court Campus, Lucknow", en: "District Court Campus, Lucknow" }, query: "District Legal Services Authority Lucknow", lat: 26.86, lng: 80.937, cats: ["legal", "compensation"] },
    { name: { hi: "जिला प्रोबेशन कार्यालय", hg: "District Probation Office", en: "District Probation Office" }, addr: { hi: "कलेक्ट्रेट, लखनऊ", hg: "Collectorate, Lucknow", en: "Collectorate, Lucknow" }, query: "District Probation Office Lucknow", lat: 26.85, lng: 80.94, cats: ["compensation"] },
    { name: { hi: "स्वाधार गृह / शक्ति सदन", hg: "Swadhar Greh / Shakti Sadan", en: "Swadhar Greh / Shakti Sadan" }, addr: { hi: "पता गोपनीय — 181 से संपर्क करें", hg: "Pata gopniya — 181 se sampark karein", en: "Address confidential — reach via 181" }, query: "Swadhar Greh Lucknow", lat: 26.87, lng: 80.99, cats: ["shelter"] },
  ],
};

export const categoryHelplines: Record<CategoryId, string[]> = {
  medical: ["108", "181"], osc: ["181"], unsure: ["181"], police: ["112"], legal: ["15100"], compensation: ["15100"], shelter: ["181"],
};

type Section = { h: keyof typeof ui; items: T[] };
export type Guide = { note: T; sections: Section[] };
const L = (hi: string, hg: string, en: string): T => ({ hi, hg, en });

const oscGuide: Guide = {
  note: L(
    "अगर आपको समझ नहीं आ रहा कि पहले कहाँ जाएं, तो सखी वन स्टॉप सेंटर सबसे सही जगह है। यहाँ एक ही छत के नीचे पुलिस सहायता, डॉक्टर, काउंसलिंग, मुफ्त वकील और 5 दिन तक सुरक्षित रहने की सुविधा मिलती है।",
    "Agar aapko samajh nahi aa raha ki pehle kahan jaayein, to Sakhi One Stop Centre sabse sahi jagah hai. Yahan ek hi chhat ke neeche police sahayata, doctor, counselling, free vakeel aur 5 din tak surakshit rehne ki suvidha milti hai.",
    "If you're unsure where to go first, the Sakhi One Stop Centre is the right place. Under one roof you get police assistance, a doctor, counselling, a free lawyer, and up to 5 days of safe stay.",
  ),
  sections: [
    { h: "hWhy", items: [
      L("पुलिस सहायता, मेडिकल मदद, काउंसलिंग — सब एक जगह।", "Police sahayata, medical madad, counselling — sab ek jagah.", "Police help, medical care and counselling — all in one place."),
      L("मुफ्त कानूनी सलाह और 5 दिन तक अस्थायी आश्रय।", "Free kanooni salah aur 5 din tak temporary aashray.", "Free legal advice and up to 5 days of temporary shelter."),
    ] },
    { h: "hSteps", items: [
      L("सीधे केंद्र जाएं या 181 पर कॉल करें।", "Seedhe kendra jaayein ya 181 par call karein.", "Walk in directly or call 181."),
      L("एक महिला केस वर्कर से अकेले में मिलें।", "Ek mahila case worker se akele mein milein.", "Meet a female case worker privately."),
      L("बिना किसी दबाव के, सिर्फ़ वही सेवाएं चुनें जो आप चाहती हैं।", "Bina kisi dabaav ke, sirf wahi sevaayein chunein jo aap chahti hain.", "Choose only the services you want, without any pressure."),
    ] },
    { h: "hRefuse", items: [
      L("DLSA (15100) या महिला हेल्पलाइन 181 से संपर्क करें।", "DLSA (15100) ya Mahila Helpline 181 se sampark karein.", "Contact DLSA (15100) or Women Helpline 181."),
      L("वे मामला जिला प्रोबेशन अधिकारी (DPO) तक पहुंचा सकते हैं।", "Woh maamla Zila Probation Adhikari (DPO) tak pahuncha sakte hain.", "They can escalate to the District Probation Officer (DPO)."),
    ] },
  ],
};

export const guides: Record<CategoryId, Guide> = {
  medical: {
    note: L(
      "घबराइए मत—किसी भी सरकारी या निजी अस्पताल में आपका प्राथमिक इलाज और मेडिको-लीगल जांच (MLC) पूरी तरह मुफ़्त है।",
      "Ghabraiye mat — kisi bhi sarkari ya private aspatal mein aapka prathmik ilaaj aur medico-legal jaanch (MLC) poori tarah free hai.",
      "Please don't worry — first-aid treatment and the medico-legal examination (MLC) are completely free at any government or private hospital.",
    ),
    sections: [
      { h: "hGet", items: [
        L("मुफ्त आपातकालीन इलाज।", "Free emergency ilaaj.", "Free emergency treatment."),
        L("फॉरेंसिक / MLC दस्तावेज़ीकरण।", "Forensic / MLC documentation.", "Forensic / MLC documentation."),
        L("गर्भ और संक्रमण से बचाव की देखभाल।", "Pregnancy aur infection se bachaav ki dekhbhaal.", "Pregnancy and infection prevention care."),
        L("मनोवैज्ञानिक प्राथमिक सहायता।", "Psychological first aid.", "Psychological first aid."),
      ] },
      { h: "hMore", items: [
        L("मेडिकल जांच 24–72 घंटों के भीतर सबसे असरदार होती है, लेकिन इलाज कभी भी लिया जा सकता है।", "Medical jaanch 24–72 ghanton ke bheetar sabse asardaar hoti hai, lekin ilaaj kabhi bhi liya ja sakta hai.", "The examination is most effective within 24–72 hours, but treatment can be sought at any time."),
      ] },
      { h: "hSteps", items: [
        L("सीधे इमरजेंसी या स्त्री रोग (गायनी) डेस्क पर जाएं।", "Seedhe emergency ya gynaecology desk par jaayein.", "Go directly to the emergency or gynaecology desk."),
        L("इलाज से पहले पुलिस FIR की ज़रूरत नहीं है (BNSS / सुप्रीम कोर्ट के नियम)।", "Ilaaj se pehle police FIR ki zaroorat nahi hai (BNSS / Supreme Court ke niyam).", "NO police FIR is required before treatment (BNSS / Supreme Court rules)."),
        L("अपनी MLC रिपोर्ट की मुफ्त कॉपी मांगें।", "Apni MLC report ki free copy maangein.", "Ask for a free copy of your MLC report."),
      ] },
      { h: "hRefuse", items: [
        L("पीड़िता को आपातकालीन इलाज से मना करना दंडनीय अपराध है।", "Peedita ko emergency ilaaj se mana karna dandniya apraadh hai.", "Refusing emergency care to a survivor is a punishable offence."),
        L("अस्पताल डेस्क से ही 181 या 112 पर कॉल करें, या नज़दीकी सखी वन स्टॉप सेंटर जाएं।", "Hospital desk se hi 181 ya 112 par call karein, ya nazdeeki Sakhi One Stop Centre jaayein.", "Call 181 or 112 from the hospital desk, or go to the nearest Sakhi One Stop Centre."),
      ] },
    ],
  },
  osc: oscGuide,
  unsure: oscGuide,
  police: {
    note: L(
      "आप FIR दर्ज कराएं या नहीं — यह पूरी तरह आपका फ़ैसला है। यहाँ सिर्फ़ आपके अधिकारों की जानकारी है।",
      "Aap FIR darj karayein ya nahi — yeh poori tarah aapka faisla hai. Yahan sirf aapke adhikaaron ki jaankari hai.",
      "Whether to file an FIR is entirely your decision. This is only information about your rights.",
    ),
    sections: [
      { h: "hRights", items: [
        L("ज़ीरो FIR: घटना कहीं भी हुई हो, किसी भी थाने में FIR दर्ज करा सकती हैं।", "Zero FIR: ghatna kahin bhi hui ho, kisi bhi thane mein FIR darj kara sakti hain.", "Zero FIR: file at ANY police station, regardless of where it happened."),
        L("महिला अधिकारी द्वारा, निजी जगह पर बयान दर्ज कराने का अधिकार।", "Mahila adhikari dwara, private jagah par bayaan darj karaane ka adhikaar.", "Right to have a woman officer record your statement in a private space."),
        L("FIR की मुफ्त कॉपी तुरंत पाने का अधिकार।", "FIR ki free copy turant paane ka adhikaar.", "Right to a free copy of the FIR immediately."),
      ] },
      { h: "hSteps", items: [
        L("नज़दीकी महिला थाना या कोई भी थाना जाएं, या 112 पर कॉल करें।", "Nazdeeki Mahila Thana ya koi bhi thana jaayein, ya 112 par call karein.", "Go to the nearest Mahila Thana or any police station, or call 112."),
        L("चाहें तो किसी भरोसेमंद व्यक्ति या OSC केस वर्कर को साथ ले जाएं।", "Chahein to kisi bharosemand vyakti ya OSC case worker ko saath le jaayein.", "You may bring a trusted person or an OSC case worker with you."),
        L("बयान पढ़कर ही हस्ताक्षर करें और FIR कॉपी लें।", "Bayaan padhkar hi hastakshar karein aur FIR copy lein.", "Read your statement before signing and take your FIR copy."),
      ] },
      { h: "hRefuse", items: [
        L("मना करने की बात लिखित में मांगें।", "Mana karne ki baat likhit mein maangein.", "Ask for the refusal in writing."),
        L("लिखित शिकायत डाक से या खुद जाकर पुलिस अधीक्षक (SP / DCP) को भेजें (BNSS के तहत)।", "Likhit shikayat daak se ya khud jaakar SP / DCP ko bhejein (BNSS ke tahat).", "Send a written complaint by post or in person to the SP / DCP under BNSS."),
        L("FIR दर्ज कराने के लिए न्यायिक मजिस्ट्रेट या DLSA के मुफ्त वकील से संपर्क करें।", "FIR darj karaane ke liye Judicial Magistrate ya DLSA ke free vakeel se sampark karein.", "Approach the Judicial Magistrate or a DLSA free legal aid lawyer to get the FIR registered."),
      ] },
    ],
  },
  legal: {
    note: L(
      "हर महिला को, आय चाहे जो हो, 100% मुफ्त सरकारी वकील पाने का कानूनी हक है।",
      "Har mahila ko, aay chahe jo ho, 100% free sarkari vakeel paane ka kanooni haq hai.",
      "Every woman is legally entitled to a 100% free government advocate, regardless of income.",
    ),
    sections: [
      { h: "hGet", items: [
        L("FIR की पैरवी, जमानत का विरोध और मुकदमे में मुफ्त वकील।", "FIR ki pairavi, zamaanat ka virodh aur mukadme mein free vakeel.", "A free lawyer for FIR follow-up, bail opposition and the trial."),
        L("कानूनी कागज़ बनाने में मुफ्त मदद।", "Kanooni kaagaz banane mein free madad.", "Free help preparing legal documents."),
      ] },
      { h: "hSteps", items: [
        L("DLSA फ्रंट ऑफिस जाएं या 15100 पर कॉल करें।", "DLSA front office jaayein ya 15100 par call karein.", "Visit the DLSA front office or call 15100."),
        L("एक साधारण आवेदन दें — पैरालीगल मदद करेंगे।", "Ek saadharan aavedan dein — paralegal madad karenge.", "Submit a simple application — paralegals will help."),
        L("आपके लिए वकील नियुक्त किया जाएगा।", "Aapke liye vakeel niyukt kiya jayega.", "A lawyer will be assigned to you."),
      ] },
      { h: "hRefuse", items: [
        L("राज्य विधिक सेवा प्राधिकरण (SLSA) से संपर्क करें।", "State Legal Services Authority (SLSA) se sampark karein.", "Contact the State Legal Services Authority (SLSA)."),
        L("या सखी वन स्टॉप सेंटर के कानूनी काउंसलर से मिलें।", "Ya Sakhi One Stop Centre ke legal counsellor se milein.", "Or meet the Sakhi One Stop Centre legal counsellor."),
      ] },
    ],
  },
  compensation: {
    note: L(
      "BNSS धारा 396 और UP रानी लक्ष्मीबाई महिला सम्मान कोष के तहत आर्थिक सहायता मिलती है — अंतिम फ़ैसले का सालों इंतज़ार किए बिना।",
      "BNSS Section 396 aur UP Rani Laxmi Bai Mahila Samman Kosh ke tahat aarthik sahayata milti hai — antim faisle ka saalon intezaar kiye bina.",
      "Financial relief is available under BNSS Section 396 and the UP Rani Laxmi Bai Mahila Samman Kosh — without waiting years for a final verdict.",
    ),
    sections: [
      { h: "hGet", items: [
        L("FIR / प्रारंभिक जांच के बाद इलाज और पुनर्वास के लिए अंतरिम राशि दी जा सकती है।", "FIR / prarambhik jaanch ke baad ilaaj aur punarvaas ke liye interim raashi di ja sakti hai.", "Interim support can be granted after the FIR / preliminary verification for medical and rehabilitation needs."),
      ] },
      { h: "hMore", items: [
        L("FIR / GD एंट्री की कॉपी", "FIR / GD entry ki copy", "Copy of FIR / GD entry"),
        L("मेडिकल / MLC रिपोर्ट", "Medical / MLC report", "Medical / MLC report"),
        L("बैंक पासबुक की कॉपी", "Bank passbook ki copy", "Bank passbook copy"),
        L("कोई साधारण पहचान पत्र — DLSA पैरालीगल आवेदन मुफ्त में तैयार करते हैं।", "Koi saadharan ID — DLSA paralegal aavedan free mein taiyaar karte hain.", "Basic ID — DLSA paralegals prepare the application for free."),
      ] },
      { h: "hSteps", items: [
        L("DLSA मुआवजा प्रकोष्ठ या जिला प्रोबेशन कार्यालय जाएं।", "DLSA compensation cell ya District Probation Office jaayein.", "Visit the DLSA Victim Compensation Cell or District Probation Office."),
        L("दस्तावेज़ों के साथ आवेदन जमा करें।", "Dastavezon ke saath aavedan jama karein.", "Submit the application with documents."),
        L("सत्यापन के बाद राशि सीधे बैंक खाते में आती है।", "Satyaapan ke baad raashi seedhe bank khaate mein aati hai.", "After verification, money is paid directly to your bank account."),
      ] },
      { h: "hRefuse", items: [
        L("अपने DLSA वकील के ज़रिए SLSA में पुनर्विचार आवेदन दें।", "Apne DLSA vakeel ke zariye SLSA mein review aavedan dein.", "File a review application with the SLSA through your DLSA lawyer."),
      ] },
    ],
  },
  shelter: {
    note: L(
      "सखी वन स्टॉप सेंटर में 5 दिन तक आपातकालीन रहने की जगह, और स्वाधार गृह / शक्ति सदन में लंबे समय के लिए सुरक्षित आवास मिलता है — बच्चों के साथ भी।",
      "Sakhi One Stop Centre mein 5 din tak emergency rehne ki jagah, aur Swadhar Greh / Shakti Sadan mein lambe samay ke liye surakshit aawaas milta hai — bachchon ke saath bhi.",
      "Sakhi One Stop Centre offers up to 5 days of emergency stay, and Swadhar Greh / Shakti Sadan offer long-term safe accommodation — including for young children.",
    ),
    sections: [
      { h: "hGet", items: [
        L("गोपनीय पता — परिवार या आरोपी को नहीं बताया जाता।", "Gopniya pata — parivaar ya aaropi ko nahi bataya jaata.", "Confidential address — never disclosed to family or the accused."),
        L("भोजन, कपड़े, काउंसलिंग और कौशल प्रशिक्षण।", "Bhojan, kapde, counselling aur skill training.", "Food, clothing, counselling and skill training."),
      ] },
      { h: "hSteps", items: [
        L("181 पर कॉल करें या सखी वन स्टॉप सेंटर जाएं।", "181 par call karein ya Sakhi One Stop Centre jaayein.", "Call 181 or go to the Sakhi One Stop Centre."),
        L("केस वर्कर आपके लिए सुरक्षित जगह तय करेंगी।", "Case worker aapke liye surakshit jagah tay karengi.", "A case worker arranges a safe place for you."),
      ] },
      { h: "hRefuse", items: [
        L("जगह भरी हो तो हेल्पलाइन 181 नज़दीकी जिला शक्ति सदन में तुरंत भेजने का इंतज़ाम करती है।", "Jagah bhari ho to Helpline 181 nazdeeki zila Shakti Sadan mein turant bhejne ka intezaam karti hai.", "If full, Helpline 181 arranges an immediate transfer to the nearest district Shakti Sadan."),
      ] },
    ],
  },
};

export const weather = {
  city: L("नई दिल्ली", "New Delhi", "New Delhi"),
  cond: L("हल्की धूप, 24°C", "Halki dhoop, 24°C", "Mild sunshine, 24°C"),
  news: [
    L("सब्ज़ियों के दाम इस हफ़्ते स्थिर रहे", "Sabziyon ke daam is hafte sthir rahe", "Vegetable prices stayed steady this week"),
    L("कल सुबह हल्की धुंध की संभावना", "Kal subah halki dhundh ki sambhavna", "Light fog expected tomorrow morning"),
    L("स्थानीय पुस्तक मेला रविवार से शुरू", "Sthaniya pustak mela Ravivaar se shuru", "Local book fair begins Sunday"),
  ],
};
