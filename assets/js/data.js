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
      gu: "શા માટે આપણે સચિત્ત ખોરાક ટાળવો જોઈએ?",
    },
    slides: [
      {
        video: "1.mp4",
        text: {
          en: "Eating Sachit food makes us cruel as we are eating food which has life",
          hi: "सचित्त भोजन करना हमें क्रूर बनाता है, क्योंकि हम ऐसा भोजन कर रहे होते हैं, जिसमें जीव होते हैं।",
          gu: "સચિત્ત ખોરાક લેવો એ આપણને ક્રૂર બનાવે છે, કારણકે આપણે એવો ખોરાક ખાઈએ છીએ જેમાં જીવ છે.",
        },
      },
      {
        video: "2.mp4",
        text: {
          en: "There are so many Jeevs in Pruthvikaay that if we were to take an Amla sized part of Pruthvikaay & increase the size of each Jeev in it to the size of a pigeon, then all those pigeons cannot even fit in this Jambudweep (1 lakh Yojan = 3200 Crore miles)",
          hi: "पृथ्वीकाय में इतने जीव हैं कि यदि पृथ्वीकाय का एक आंवले के बराबर भाग लेकर उसमें प्रत्येक जीव का आकार कबूतर के बराबर कर दें तो वे सारे कबूतर इस जम्बुद्वीप में भी नहीं समा सकते (1 लाख योजन = 3200 करोड मील)",
          gu: "પૃથ્વીકાય ના શરીરમાં એટલા બધા જીવો છે કે જો પૃથ્વીકાય ના શરીરનો એક આમળા જેટલો પુથ્વીકાયનો ભાગ લઈએ અને દરેક જીવનું કદ કબૂતર જેટલું કરીએ તો તે બધા કબૂતરો આ જંબુદ્વીપમાં પણ સમાઈ શકતા નથી. (1 લાખ યોજન = 3200 કરોડ માઇલ)",
        },
      },
      {
        video: "3.mp4",
        text: {
          en: "If we take a drop of Apkaay & increase the size of each Jeev in it to the size of a Rai (mustard) seed, then all the Jeevs cannot even fit in this Jambudweep",
          hi: "यदि हम अपकाय की एक बूंद लेकर उसमें एक राई (सरसों) के दाने के बराबर एक-एक जीव का आकार बढ़ा दें तो सारे जीव इस जम्बुद्वीप में भी समा नहीं सकते।",
          gu: "જો આપણે અપ્કાયનું એક ટીપું લઈએ અને તેમાં દરેક જીવનું કદ રાઈ (સરસવ) ના દાણા જેટલું વધારીએ તો બધા જીવો આ જંબુદ્વીપમાં સમાઈ પણ શકે નહીં.",
        },
      },
      {
        video: "4.mp4",
        text: {
          en: "If we take Teukaay the size of rice & increase the size of each Jeev in it to the size of a Khuskhus then all the Jeevs cannot even fit in this Jambudweep",
          hi: "यदि हम 1 चावल के जितना तेउकाय लें और उसमें प्रत्येक जीव का आकार एक खसखस के आकार तक बढ़ा दें तो सारे जीव इस जम्बुद्वीप में भी समा नहीं सकते।",
          gu: "જો આપણે 1 ચોખાના જેટલું તેઉકાય લઈએ અને તેમાંના દરેક જીવનું કદ એક ખસખસ જેટલું વધારીએ તો બધા જીવો આ જંબુદ્વીપમાં પણ સમાય શકે નહીં..",
        },
      },
      {
        video: "5.mp4",
        text: {
          en: "If we take Vaukaay the size of a neem leaf & increase the size of each Jeev in it to the size of Nit (Leekh)  then all the Jeevs in it cannot even fit in this Jambudweep",
          hi: "यदि हम निम के पत्ते के जितना का वायुकाय लें और उसमें प्रत्येक जीव का आकार लीख जितना बढ़ा दें तो उसमें जितने भी जीव हैं, वे इस जम्बुद्वीप में भी समा नहीं सकते।",
          gu: "જો આપણે લીમડાના પાંદડા ના જેટલું વાયુકાય લઈએ અને તેમાં રહેલા દરેક જીવનું કદ લીખ જેટલું વધારીએ, તો તેમાં રહેલા તમામ જીવો આ જંબુદ્વીપમાં પણ સમાઈ શકે નહીં.",
        },
      },
    ],
  },

  {
    id: 2,
    page: "water-achit.html",
    title: {
      en: "How to make water Achit?",
      hi: "पानी को अचित्त कैसे कर सकते हैं ?",
      gu: "પાણીને અચિત્ત કેવી રીતે બનાવી શકીએ ?",
    },
    slides: [
      {
        video: "1.mp4",
        text: {
          en: "Water when boiled till boiling point becomes Achit. It remains Achit for specific period depending on the season",
          hi: "उच्चतम तापमान में पानी को उबालने से वह अचित्त हो जाता है। भिन्न भिन्न समय (ऋतु) के अनुसार वह कुछ घंटो तक अचित्त ही रहता है ।",
          gu: "સૌથી વધુ તાપમાને પાણી ઉકાળવાથી તે અચિત્ત બને છે. અલગ-અલગ સમય (ઋતુ) પ્રમાણે થોડા કલાકો સુધી તે અચિત્ત જ રહે છે.",
        },
      },
      {
        video: "2.mp4",
        text: {
          en: "Winter - 4 Prahars or less tha 12 hours approximately (from sunrise to sunset)",
          hi: "ठंडी में (शीत ऋतु) - चार प्रहर या अंदाज़ से १२ घंटे (सूर्योदय से सूर्यास्त तक)",
          gu: "ઠંડીમાં (શિયાળાની મોસમ) - ચાર પ્રહર અથવા અંદાજથી 12 કલાક (સૂર્યોદય થી સૂર્યાસ્ત સુધી )",
        },
      },
      {
        video: "3.mp4",
        text: {
          en: "Summer - 5 Prahar or 15 hours approximately",
          hi: "गर्मी में (ग्रीष्म ऋतु) - पाँच प्रहर या अंदाज़ से पंद्रह घंटे",
          gu: "ઉનાળામાં - પાંચ પ્રહર અથવા અંદાઝથી પંદર કલાક",
        },
      },
      {
        video: "4.mp4",
        text: {
          en: "Monsoon - 3 Prahar or 9 hours approximately",
          hi: "वर्षा में (वर्षा ऋतु) - तीन प्रहर या अंदाज़ से नौ घंटे",
          gu: "વરસાદમાં - ત્રણ પ્રહર અથવા અંદાઝથી નવ કલાક",
        },
      },
      {
        video: "5.mp4",
        text: {
          en: "One Prahar = Total daytime / 4",
          hi: "एक प्रहर = कुल दिन का समय /4",
          gu: "એક પ્રહર = કુલ દિવસનો સમય /4",
        },
      },
      {
        video: "6.mp4",
        text: {
          en: "I.e if daytime is 12 hours then One Prahar = 12 / 4 = 3 Hours",
          hi: "अर्थात यदि दिन का समय 12 घंटे है तो एक प्रहर = 12 / 4 = 3 घंटे",
          gu: "એટલે કે, જો દિવસનો સમય 12 કલાક હોય તો એક પ્રહર = 12 / 4 = 3 કલાક",
        },
      },
    ],
  },

  {
    id: 3,
    page: "food-achit.html",
    title: {
      en: "How to make food Achit?",
      hi: "भोजन को अचित्त कैसे बनाएँ?",
      gu: "ખોરાકને અચિત્ત કેવી રીતે બનાવવો?",
    },
    slides: [
      {
        video: "1.mp4",
        text: {
          en: "Fruits when cut peeled and made seedless becomes Achit after 48 minutes",
          hi: "फल को सुधारने  - छिलने और बीजरहित करने के ४८ मिनट बाद वह अचित्त होता है",
          gu: "ફળોને જ્યારે છાલ કાઢીને બીજ વગરના બનાવવામાં આવે ત્યારે 48 મિનિટ પછી અચિત્ત બની જાય છે",
        },
      },
      {
        video: "2.mp4",
        text: {
          en: "Fruit Juice or Vegetables Juice without seeds becomes Achit after 48 minutes",
          hi: "फलों का रस या हरी सब्ज़ी  का रस बीजरहित करने के  ४८ मिनट बाद अचित्त होता है",
          gu: "બીજ વિના ફળનો રસ અથવા શાકભાજીનો રસ 48 મિનિટ પછી અચિત્ત બની જાય છે.",
        },
      },
      {
        video: "3.mp4",
        text: {
          en: "Vegetables do not become Achit just by cutting them. It has to be boiled or cooked",
          hi: "सब्ज़ियों को केवल सुधारने से वे अचित्त नहीं होते। उन्हें उबालने या पकाने के बाद ही वह अचित्त होते हैं ।",
          gu: "શાકભાજી માત્ર સુધારવાથી અચિત્ત બની જતા નથી. તેને બાફવું અથવા રાંધવું પડે છે",
        },
      },
      {
        video: "4.mp4",
        text: {
          en: "Salt has to be fried on Tava or in furnace (Bhatti) to make it Achit",
          hi: "नमक को अचित्त बनाने के लिए उसे तवे पर या भट्टी में सेकना पड़ता है ।",
          gu: "મીઠાને અચિત્ત બનાવવા માટે તવા પર અથવા ભઠ્ઠીમાં સેકવું પડે છે",
        },
      },
      {
        video: "5.mp4",
        text: {
          en: "Salt roasted in furnace remains Achit for 1- 2 years or Until it becomes moist",
          hi: "भट्टी में सेका हुआ नमक १-२ साल तक अचित्त रहता है (जब तक उसमें नमी न आ जाए या उस में से पानी न छूटे)",
          gu: "ભઠ્ઠીમાં શેકેલું મીઠું 1-2 વર્ષ સુધી અચિત્ત રહે છે અથવા તે ભેજવાળું ન થાય ત્યાં સુધી અચિત્ત રહે છે",
        },
      },
      {
        video: "6.mp4",
        text: {
          en: "Strawberry & Kiwi cannot be made Achit just by cutting as its skin contains small seeds which cannot be removed. Its juice can be used after 48 minutes after filtering the seeds",
          hi: "स्ट्रॉबेरी और कीवी को सिर्फ काटकर अचित्त नहीं बनाया जा सकता क्योंकि इनके छिलके में छोटे-छोटे बीज होते हैं जिन्हें हटाया नहीं जा सकता। बीज छानने के 48 मिनट बाद इसके रस का उपयोग किया जा सकता है।",
          gu: "સ્ટ્રોબેરી અને કિવીને માત્ર કાપીને અચિત્ત બનાવી શકાતી નથી કારણ કે તેની છાલમાં નાના બીજ હોય ​​છે જેને દૂર કરી શકાતા નથી. તેનો રસ બીજને ગાળીને 48 મિનિટ પછી વાપરી શકાય છે.",
        },
      },
      {
        video: "7.mp4",
        text: {
          en: "Salt rosted on Tava remains Achit for a fixed period as per season",
          hi: "तवे पर सेका हुआ नमक ऋतु के अनुसार कुछ कालावधि तक अचित्त रहता है",
          gu: "તવા પર સેકેલું મીઠું ઋતુ પ્રમાણે થોડા સમયગાળા માટે અચિત્ત રહે છે.",
        },
      },
      {
        video: "8.mp4",
        text: {
          en: "Special cases - Pomegranate seeds are Sachit. So if the seeds are mixed in some food item, it becomes Sachit",
          hi: "विशेष विषय में - अनार के दाने सचित्त है, इसलिए उसे अगर किसी खाद्य पदार्थ में मिलाते है तो वह पदार्थ भी अभक्ष्य सचित्त हो जाता है ।",
          gu: "ખાસ કેસોમાં - દાડમના બીજ સચિત્ત છે. તેથી જો કોઈ ખાદ્ય પદાર્થમાં બીજ ભેળવવામાં આવે તો તે અભક્ષ્ય સચિત્ત બને છે.",
        },
      },
      {
        video: "9.mp4",
        text: {
          en: "Guava seeds do not become Achit even after being cooked",
          hi: "पेरू (अमरुद) के बीज पकने के बाद भी अचित्त नहीं होते हैं।",
          gu: "જામફળના બીજ રાંધ્યા પછી પણ અચિત્ત થતા નથી.",
        },
      },
      {
        video: "10.mp4",
        text: {
          en: "Cucumber needs to be cooked properly to make it Achit. It should not be hard.",
          hi: "खीरा को अच्छी तरह से पकाकर अचित्त बनाया जा सकता है ।वह कड़क नहीं होना चाहिए।",
          gu: "કાકડીને અચિત્ત બનાવવા માટે યોગ્ય રીતે રાંધવાની જરૂર છે. તે કડક ન હોવી જોઈએ.",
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
      gu: "આપણી શું કરવું જોઈએ?",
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
          hi: "हमें आयोडीन युक्त नमक के स्थान पर सिंधव नमक या काला नमक का उपयोग करना चाहिए।",
          gu: "આપણે આયોડાઇઝ્ડ મીઠાને બદલે સિંધાલૂણ મીઠું અથવા કાળું મીઠું વાપરવું જોઈએ.",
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
          en: "We must not refrigerate fruit juice / boiled water",
          hi: "हमें फलों के रस/उबले हुए पानी को फ्रिज में नहीं रखना चाहिए।",
          gu: "આપણે ફળોના રસ / ઉકાળેલા પાણીને રેફ્રિજરેટરમાં ન રાખવું જોઈએ.",
        },
      },
      {
        video: "4.mp4",
        text: {
          en: "We must always offer Achit food to Sadhu - Sadhviji",
          hi: "हमें साधु-साध्वीजी को हमेशा अचित्त भोजन ही वोहराना चाहिए।",
          gu: "આપણે હંમેશા સાધુ - સાધ્વીજીભગવંત ને અચિત ભોજન વહોરાવવું જોઈએ.",
        },
      },
      {
        video: "5.mp4",
        text: {
          en: "We must eat fruits which are Achit",
          hi: "हमें अचित्त फल खाने चाहिए।",
          gu: "આપણે અચિત્ત ફળો ખાવા જોઈએ.",
        },
      },
      {
        video: "6.mp4",
        text: {
          en: "We must avoid food items which contain raw vegetables or use boiled vegetables",
          hi: "हमें ऐसे खाद्य पदार्थों से बचना चाहिए जिनमें कच्ची सब्जियाँ हों या उबली हुई सब्जियों का उपयोग करना चाहिए",
          gu: "આપણે એવી ખાદ્ય ચીજો ટાળવી જોઈએ જેમાં કાચા શાકભાજી હોય અથવા બાફેલા શાકભાજીનો ઉપયોગ કરવો જોઈએ",
        },
      },
    ],
  },
];
