// Content for the four topic pages and the index menu.
// Every text has en / hi / gu. Pages are built from this by slides.js; the menu circles on
// index.html are filled from it by index.js.
//
// title  : heading, side-tab label and round menu button text (wraps naturally)
// endLink: (optional) arrow shown on the last slide that opens another page
// slides : one entry per video in assets/videos/<id>/<n>.mp4, with its caption
//
// NOTE: Hindi / Gujarati below were written without a source (Figma carries English only) —
//       please have them proofread. Captions for topics 2-4 are still empty: add the text.

var SACHIT_TOPICS = [
  {
    id: 1,
    page: "why-sachit.html",
    title: {
      en: "Why should we avoid Sachit food?",
      hi: "हमें सचित्त भोजन क्यों नहीं करना चाहिए?",
      gu: "આપણે સચિત્ત ખોરાક કેમ ટાળવો જોઈએ?",
    },
    slides: [
      {
        video: "1.mp4",
        text: {
          en: "Eating Sachit food makes us cruel because we are consuming food that contains living beings",
          hi: "सचित्त भोजन करना हमें क्रूर बनाता है, क्योंकि हम ऐसा भोजन करते हैं जिसमें जीव होते हैं।",
          gu: "સચિત્ત ખોરાક ખાવાથી આપણે ક્રૂર બનીએ છીએ, કારણ કે આપણે એવો ખોરાક ખાઈએ છીએ જેમાં જીવ હોય છે.",
        },
      },
      {
        video: "2.mp4",
        text: {
          en: "There are so many Jeevs in Pruthvikay that if we took an Amla-sized portion of Pruthvikay and enlarged each Jeev in it to the size of a pigeon, all those pigeons would not fit in Jambudweep (1 lakh Yojan = 3200 Crore miles)",
          hi: "पृथ्वीकाय में इतने जीव हैं कि यदि पृथ्वीकाय का आँवले के बराबर एक भाग लेकर उसमें प्रत्येक जीव का आकार कबूतर के बराबर कर दें, तो वे सभी कबूतर जम्बूद्वीप में भी नहीं समा सकते। (1 लाख योजन = 3200 करोड़ मील)",
          gu: "પૃથ્વીકાયમાં એટલા બધા જીવો છે કે જો તેનો આમળા જેટલો ભાગ લઈને તેમાંના દરેક જીવનું કદ કબૂતર જેટલું કરીએ, તો તે બધા કબૂતરો જંબુદ્વીપમાં પણ સમાઈ શકશે નહીં. (1 લાખ યોજન = 3200 કરોડ માઇલ)",
        },
      },
      {
        video: "3.mp4",
        text: {
          en: "If we take a drop of Apkay and enlarge each Jeev in it to the size of a rai (mustard seed), all those Jeevs would not fit in Jambudweep.",
          hi: "यदि हम अप्काय की एक बूँद लें और उसमें प्रत्येक जीव का आकार राई के दाने जितना बड़ा कर दें, तो वे सभी जीव जम्बूद्वीप में भी नहीं समा पाएँगे।",
          gu: "જો આપણે અપ્કાયનું એક ટીપું લઈએ અને તેમાંના દરેક જીવનું કદ રાઈના દાણા જેટલું મોટું કરીએ, તો તે બધા જીવો જંબુદ્વીપમાં પણ સમાઈ શકશે નહીં.",
        },
      },
      {
        video: "4.mp4",
        text: {
          en: "If we take a grain-of-rice-sized portion of Teukaay and enlarge each Jeev in it to the size of a Khuskhus seed, all those Jeevs would not fit in Jambudweep.",
          hi: "यदि हम एक चावल के दाने जितना तेउकाय लें और उसमें प्रत्येक जीव का आकार खसखस के दाने जितना बड़ा कर दें, तो वे सभी जीव जम्बूद्वीप में भी नहीं समा पाएँगे।",
          gu: "જો આપણે એક ચોખાના દાણા જેટલું તેઉકાય લઈએ અને તેમાંના દરેક જીવનું કદ ખસખસના દાણા જેટલું મોટું કરીએ, તો તે બધા જીવો જંબુદ્વીપમાં પણ સમાઈ શકશે નહીં.",
        },
      },
      {
        video: "5.mp4",
        text: {
          en: "If we take a neem-leaf-sized area of Vaukay and enlarge each Jeev in it to the size of a nit (leekh), all those Jeevs would not fit in Jambudweep",
          hi: "यदि हम नीम के पत्ते के बराबर आकार का वाउकाय लें और उसमें प्रत्येक जीव का आकार लीख जितना बड़ा कर दें, तो वे सभी जीव जम्बूद्वीप में भी नहीं समा पाएँगे।",
          gu: "જો આપણે લીમડાના પાન જેટલા કદનો વાઉકાય લઈએ અને તેમાંના દરેક જીવનું કદ લીખ જેટલું મોટું કરીએ, તો તે બધા જીવો જંબુદ્વીપમાં પણ સમાઈ શકશે નહીં.",
        },
      },
    ],
  },

  {
    id: 2,
    page: "water-achit.html",
    title: {
      en: "How can we make water Achit?",
      hi: "पानी को अचित्त कैसे कर सकते हैं?",
      gu: "પાણીને અચિત્ત કેવી રીતે બનાવી શકાય?",
    },
    slides: [
      {
        video: "1.mp4",
        text: {
          en: "Water becomes Achit when it is boiled thoroughly. It remains Achit for a limited period, which varies according to the season.",
          hi: "पानी को अच्छी तरह उबालने पर वह अचित्त हो जाता है। ऋतु के अनुसार वह कुछ घंटों तक ही अचित्त रहता है।",
          gu: "પાણીને સારી રીતે ઉકાળવાથી તે અચિત્ત બને છે. ઋતુ પ્રમાણે તે થોડા કલાકો સુધી જ અચિત્ત રહે છે.",
        },
      },
      {
        video: "2.mp4",
        text: {
          en: "Winter – 4 Prahars or approximately 12 hours (from sunrise to sunset)",
          hi: "शीत ऋतु में – चार प्रहर या लगभग 12 घंटे (सूर्योदय से सूर्यास्त तक)",
          gu: "શિયાળામાં – ચાર પ્રહર અથવા અંદાજે 12 કલાક (સૂર્યોદયથી સૂર્યાસ્ત સુધી)",
        },
      },
      {
        video: "3.mp4",
        text: {
          en: "Summer – 5 Prahars or approximately 15 hours",
          hi: "ग्रीष्म ऋतु में – पाँच प्रहर या लगभग 15 घंटे",
          gu: "ઉનાળામાં – પાંચ પ્રહર અથવા અંદાજે 15 કલાક",
        },
      },
      {
        video: "4.mp4",
        text: {
          en: "Monsoon – 3 Prahars or approximately 9 hours",
          hi: "वर्षा ऋतु में – तीन प्रहर या लगभग 9 घंटे",
          gu: "ચોમાસામાં – ત્રણ પ્રહર અથવા અંદાજે 9 કલાક",
        },
      },
      {
        video: "5.mp4",
        text: {
          en: "One Prahar = Total daytime duration ÷ 4",
          hi: "एक प्रहर = दिन के कुल समय का ¼ भाग",
          gu: "એક પ્રહર = દિવસના કુલ સમયનો ¼ ભાગ",
        },
      },
      {
        video: "6.mp4",
        text: {
          en: "That is, if the daytime duration is 12 hours, then one Prahar = 12/ 4 = 3 hours",
          hi: "अर्थात,यदि दिन का समय 12 घंटे है तो, एक प्रहर = 12 / 4 = 3 घंटे",
          gu: "એટલે કે, જો દિવસનો સમય 12 કલાક હોય તો એક પ્રહર = 12 / 4 = 3 કલાક",
        },
      },
    ],
  },

  {
    id: 3,
    page: "food-achit.html",
    title: {
      en: "How can we make food Achit?",
      hi: "खाद्य पदार्थों को अचित्त कैसे कर सकते हैं?",
      gu: "ખોરાકને અચિત્ત કેવી રીતે બનાવી શકાય?",
    },
    slides: [
      {
        video: "1.mp4",
        text: {
          en: "Fruits become Achit after 48 minutes when they are cut, peeled and their seeds are removed.",
          hi: "फलों को सुधारने, छीलने और बीज निकालने के 48 मिनट बाद वे अचित्त हो जाते हैं।",
          gu: "ફળોને સુધારીને, છાલ ઉતારીને અને તેના બીજ કાઢી લીધા પછી 48 મિનિટે તે અચિત્ત બને છે.",
        },
      },
      {
        video: "2.mp4",
        text: {
          en: "Fruit juice or vegetable juice becomes Achit after 48 minutes when it is made seedless.",
          hi: "फलों का रस या हरी सब्ज़ियों का रस बीजरहित करने के 48 मिनट बाद अचित्त होता है।",
          gu: "બીજ કાઢી લીધા પછી ફળોનો રસ અથવા લીલાં શાકભાજીનો રસ 48 મિનિટ પછી અચિત્ત બને છે.",
        },
      },
      {
        video: "3.mp4",
        text: {
          en: "Vegetables do not become Achit merely by preparing them. They become Achit only after being boiled or cooked.",
          hi: "सब्ज़ियाँ केवल सुधारने से अचित्त नहीं होतीं। वे उबालने या पकाने के बाद ही अचित्त होती हैं।",
          gu: "શાકભાજી માત્ર સુધારવાથી અચિત્ત બનતાં નથી. તે બાફ્યા અથવા રાંધ્યા પછી જ અચિત્ત બને છે.",
        },
      },
      {
        video: "4.mp4",
        text: {
          en: "To make salt Achit, it must be roasted on a tava or in a furnace (Bhatti).",
          hi: "नमक को अचित्त बनाने के लिए उसे तवे पर या भट्टी में सेंकना पड़ता है।",
          gu: "મીઠાને અચિત્ત બનાવવા માટે તેને તવા પર અથવા ભઠ્ઠીમાં શેકવું પડે છે.",
        },
      },
      {
        video: "5.mp4",
        text: {
          en: "Salt roasted in a furnace remains Achit for 1–2 years, or until it becomes moist.",
          hi: "भट्टी में सेंका हुआ नमक 1–2 साल तक अचित्त रहता है, या जब तक उसमें नमी न आ जाए अथवा उसमें से पानी न छूटने लगे।",
          gu: "ભઠ્ઠીમાં શેકેલું મીઠું 1–2 વર્ષ સુધી અથવા તે ભેજવાળું ન થાય ત્યાં સુધી અચિત્ત રહે છે.",
        },
      },
      {
        video: "6.mp4",
        text: {
          en: "Strawberries and kiwis cannot be made Achit simply by preparing them, as their skin contains tiny seeds that cannot be removed. Their juice may be used 48 minutes after filtering out the seeds.",
          hi: "स्ट्रॉबेरी और कीवी को केवल सुधारने से अचित्त नहीं बनाया जा सकता, क्योंकि इनके छिलके में छोटे-छोटे बीज होते हैं, जिन्हें अलग नहीं किया जा सकता। इनके रस को बीज छानने के 48 मिनट बाद उपयोग में लिया जा सकता है।",
          gu: "સ્ટ્રોબેરી અને કિવીને માત્ર સુધારવાથી અચિત્ત બનાવી શકાતાં નથી, કારણ કે તેમની છાલમાં નાના-નાના બીજ હોય છે, જેને અલગ કરી શકાતાં નથી. તેમનો રસ બીજ ગાળ્યા પછી 48 મિનિટે ઉપયોગમાં લઈ શકાય છે.",
        },
      },
      {
        video: "7.mp4",
        text: {
          en: "Salt roasted on a Tava remains Achit for a specific period, depending on the season.",
          hi: "तवे पर सेंका हुआ नमक ऋतु के अनुसार निश्चित समयावधि तक अचित्त रहता है।",
          gu: "તવા પર શેકેલું મીઠું ઋતુ પ્રમાણે નિશ્ચિત સમયગાળા સુધી અચિત્ત રહે છે.",
        },
      },
      {
        video: "8.mp4",
        text: {
          en: "Special cases - Pomegranate seeds are Sachit. Therefore, if they are mixed into any food item, that food item also becomes Sachit and Abhakshya.",
          hi: "विशेष परिस्थितियों में - अनार के दाने सचित्त होते हैं। इसलिए यदि उन्हें किसी खाद्य पदार्थ में मिलाया जाता है, तो वह खाद्य पदार्थ भी सचित्त और अभक्ष्य हो जाता है।",
          gu: "વિશેષ પરિસ્થિતિઓમાં - દાડમના દાણા સચિત્ત હોય છે. તેથી જો તેને કોઈ ખાદ્ય પદાર્થમાં ભેળવવામાં આવે, તો તે ખાદ્ય પદાર્થ પણ સચિત્ત અને અભક્ષ્ય બને છે.",
        },
      },
      {
        video: "9.mp4",
        text: {
          en: "Guava seeds do not become Achit even after cooking.",
          hi: "पेरू (अमरुद) के बीज पकने के बाद भी अचित्त नहीं होते हैं।",
          gu: "જામફળના બીજ રાંધ્યા પછી પણ અચિત્ત થતાં નથી.",
        },
      },
      {
        video: "10.mp4",
        text: {
          en: "Cucumber must be cooked thoroughly to make it Achit. It should not remain hard.",
          hi: "खीरे को अच्छी तरह पकाने से ही वह अचित्त होता है। वह कड़क नहीं होना चाहिए।",
          gu: "કાકડીને સારી રીતે રાંધવાથી જ તે અચિત્ત બને છે. તે કડક ન રહેવી જોઈએ.",
        },
      },
    ],
  },

  {
    id: 4,
    page: "what-to-do.html",
    title: {
      en: "What should we do?",
      hi: "हमें क्या करना चाहिए?",
      gu: "આપણે શું કરવું જોઈએ?",
    },
    endLink: {
      page: "pranam.html",
      label: { en: "Pranam", hi: "प्रणाम", gu: "પ્રણામ" },
    },
    slides: [
      {
        video: "1.mp4",
        text: {
          en: "We must use Sindhav salt or Rock salt instead of Iodised salt",
          hi: "हमें आयोडीन युक्त नमक के स्थान पर सिंधव नमक या सेंधा नमक का उपयोग करना चाहिए।",
          gu: "આપણે આયોડાઇઝડ મીઠાને બદલે સિંધાલૂણ અથવા સિંધવ મીઠું વાપરવું જોઈએ..",
        },
      },
      {
        video: "2.mp4",
        text: {
          en: "We must not eat raw salad",
          hi: "हमें कच्चा सलाद नहीं खाना चाहिए।",
          gu: "આપણે કાચું સલાડ ન ખાવું જોઈએ.",
        },
      },
      {
        video: "3.mp4",
        text: {
          en: "We must not refrigerate fruit juice or boiled water",
          hi: "हमें फलों के रस या उबले हुए पानी को फ्रिज में नहीं रखना चाहिए।",
          gu: "આપણે ફળોના રસ અથવા ઉકાળેલા પાણીને રેફ્રિજરેટરમાં ન રાખવું જોઈએ.",
        },
      },
      {
        video: "4.mp4",
        text: {
          en: "We should always offer only Achit food to Sadhu-Sadhviji Bhagwant.",
          hi: "हमें साधु-साध्वीजी भगवंत को हमेशा अचित्त भोजन ही वोहराना चाहिए।",
          gu: "આપણે હંમેશાં સાધુ-સાધ્વીજી ભગવંતને અચિત્ત ભોજન જ વહોરાવવું જોઈએ.",
        },
      },
      {
        video: "5.mp4",
        text: {
          en: "We should eat fruits that are Achit",
          hi: "हमें अचित्त फल खाने चाहिए।",
          gu: "આપણે અચિત્ત ફળો ખાવા જોઈએ.",
        },
      },
      {
        video: "6.mp4",
        text: {
          en: "We should avoid food items containing raw vegetables and use well-cooked vegetables instead",
          hi: "हमें कच्ची सब्जियों वाले खाद्य पदार्थों से बचना चाहिए और इसके बजाय अच्छी तरह उबली हुई सब्जियों का उपयोग करना चाहिए।",
          gu: "આપણે કાચાં શાકભાજી ધરાવતી ખાદ્ય વસ્તુઓ ટાળવી જોઈએ અને તેના બદલે સારી રીતે બાફેલાં શાકભાજીનો ઉપયોગ કરવો જોઈએ.",
        },
      },
    ],
  },
];
