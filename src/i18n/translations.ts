export type Language = 'en' | 'ur';

export const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Catering Services',
      gallery: 'Food Gallery',
      planner: 'Event Planning',
      contact: 'Contact',
      bookWhatsapp: 'Book on WhatsApp',
      menuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
    },
    hero: {
      labels: ['CATERING', 'FOOD', 'EVENT PLANNING'],
      headlineStart: 'Where ',
      headlineHighlight: 'Royal Hospitality',
      headlineEnd: ' Meets Extraordinary Celebrations',
      supporting:
        'From elegant wedding feasts to unforgettable celebrations, NSK Caterers brings exceptional food presentation, thoughtful hospitality and professional event planning to your special occasions.',
      urduAccent: 'آپ کی خوشیوں میں ذائقہ اور شاہانہ مہمان نوازی',
      exploreBtn: 'Explore Our Catering',
      bookBtn: 'Book on WhatsApp',
      scrollHint: 'Scroll to Explore',
      whatsappMessage:
        'Assalam-o-Alaikum NSK Caterers! I would like to inquire about catering and event planning for an upcoming celebration.',
    },
    marquee: [
      'Weddings',
      'Mehndi',
      'Mayoun',
      'Nikkah',
      'Walima',
      'Engagements',
      'Birthday Events',
      'Corporate Events',
      'Private Gatherings',
    ],
    about: {
      eyebrow: 'About NSK Caterers',
      heading: 'Exceptional Taste. Elegant Presentation. Royal Hospitality.',
      lead: 'Every gathering deserves dining that honors your guests and elevates the occasion.',
      body1:
        'At NSK Caterers & Event Planner, we approach every celebration with measured craft—pairing authentic Pakistani culinary traditions with disciplined presentation, gleaming serviceware, and attentive guest hospitality.',
      body2:
        'Whether hosting an intimate family Nikkah or a grand Walima banquet, our planning team coordinates buffet choreography, table styling, and warm table-side service so hosts can remain effortlessly present with their loved ones.',
      pillars: [
        'Refined Buffet Choreography',
        'Thoughtful Guest Service',
        'Cohesive Event Styling',
      ],
      cta: 'Discuss Your Event',
      whatsappMessage:
        'Assalam-o-Alaikum NSK Caterers! I would like to learn more about your catering and event planning services.',
    },
    services: {
      eyebrow: 'Signature Offerings',
      heading: 'Our Catering Services',
      subheading:
        'Tailored culinary presentation and event coordination crafted for milestone celebrations.',
      exploreLink: 'Explore Service',
      inquireBtn: 'Inquire on WhatsApp',
      items: {
        wedding: {
          title: 'Wedding Catering',
          description:
            'Grand banquet service, coordinated guest flow, and regal dining presentation designed for memorable Pakistani weddings.',
          whatsapp:
            'Assalam-o-Alaikum NSK Caterers! I would like to inquire about Wedding Catering services.',
        },
        mehndiMayoun: {
          title: 'Mehndi & Mayoun Catering',
          description:
            'Vibrant festive setups and aromatic culinary stations tailored to traditional pre-wedding evenings.',
          whatsapp:
            'Assalam-o-Alaikum NSK Caterers! I am looking for Mehndi & Mayoun Catering arrangements.',
        },
        nikkahWalima: {
          title: 'Nikkah & Walima Catering',
          description:
            'Dignified, serene reception dining with polished chafing stations, floral table accents, and gracious hospitality.',
          whatsapp:
            'Assalam-o-Alaikum NSK Caterers! Please share details for Nikkah & Walima Catering.',
        },
        birthday: {
          title: 'Birthday Party Catering',
          description:
            'Thoughtfully curated menus and celebratory dessert displays for intimate milestone birthdays and family gatherings.',
          whatsapp:
            'Assalam-o-Alaikum NSK Caterers! I would like to inquire about Birthday Party Catering.',
        },
        corporate: {
          title: 'Corporate Catering',
          description:
            'Punctual, polished executive dining and formal buffet arrangements for conferences, launches, and company dinners.',
          whatsapp:
            'Assalam-o-Alaikum NSK Caterers! I would like to discuss Corporate Catering for an upcoming event.',
        },
        private: {
          title: 'Private Event Catering',
          description:
            'Personalized home dinners, engagements, and family feasts managed with quiet elegance from setup to service.',
          whatsapp:
            'Assalam-o-Alaikum NSK Caterers! I would like to inquire about Private Event Catering.',
        },
        buffet: {
          title: 'Buffet Arrangements',
          description:
            'Symmetrical royal buffet layouts featuring gleaming gold chafing dishes, warm lighting, and dedicated service attendants.',
          whatsapp:
            'Assalam-o-Alaikum NSK Caterers! I would like to inquire about Buffet Arrangements.',
        },
        presentation: {
          title: 'Food Presentation & Setup',
          description:
            'Bespoke table styling, brassware cloches, fresh floral styling, and cohesive visual presentation for your dining space.',
          whatsapp:
            'Assalam-o-Alaikum NSK Caterers! I would like to inquire about Food Presentation & Setup.',
        },
      },
    },
    food: {
      eyebrow: 'Culinary Direction',
      heading: 'Our Food Collection',
      subheading:
        'Explore our customizable menu categories. Final selections and dish preferences are tailored together during your consultation.',
      disclaimer:
        'Categories below illustrate consultation options—custom menus are finalized directly with our team.',
      askBtn: 'Ask About This Menu',
      categories: {
        traditionalPakistani: {
          name: 'Traditional Pakistani Cuisine',
          description:
            'Classic heritage recipes prepared with aromatic whole spices and presented in traditional brass and gold serving vessels.',
        },
        bbqGrill: {
          name: 'BBQ & Grill',
          description:
            'Charcoal-kissed skewers, tender grilled cuts, and freshly prepared platters served hot with accompaniments.',
        },
        riceBiryani: {
          name: 'Rice & Biryani',
          description:
            'Fragrant aged basmati rice dishes infused with saffron, whole aromatics, and ceremonial garnishes.',
        },
        traditionalCurries: {
          name: 'Traditional Curries',
          description:
            'Slow-simmered gravies and celebratory main courses balanced for formal family feasts and grand buffets.',
        },
        appetizersStarters: {
          name: 'Appetizers & Starters',
          description:
            'Welcoming bite-sized savories and crisp starters arranged for guest reception and cocktail-style mingling.',
        },
        dessertsSweets: {
          name: 'Desserts & Sweets',
          description:
            'Artfully tiered traditional mithai, warm puddings, and celebratory confections garnished with pistachios and gold.',
        },
        beverages: {
          name: 'Beverages',
          description:
            'Refreshing seasonal welcome drinks, traditional warm infusions, and table-side beverage service.',
        },
      },
      whatsappTemplate:
        'Assalam-o-Alaikum NSK Caterers! I would like to ask about menu options for: ',
    },
    planner: {
      eyebrow: 'Interactive Consultation',
      heading: 'Event Catering Planner',
      subheading:
        'Outline your celebration in five simple steps and send your brief directly to our WhatsApp booking desk.',
      stepLabel: 'Step',
      ofLabel: 'of',
      prevBtn: 'Previous',
      nextBtn: 'Next Step',
      sendWhatsappBtn: 'Send Inquiry on WhatsApp',
      saveDateBtn: 'Save the Date (.ICS)',
      resetBtn: 'Start Over',
      steps: [
        'Event Type',
        'Event Date',
        'Guest Count',
        'Catering Style',
        'Contact Details',
      ],
      step1Title: 'What celebration are you planning?',
      eventTypes: [
        'Wedding',
        'Mehndi',
        'Mayoun',
        'Nikkah',
        'Walima',
        'Birthday',
        'Corporate Event',
        'Private Gathering',
        'Other',
      ],
      step2Title: 'Select your preferred event date',
      dateHint: 'Choose a tentative or confirmed date to save on your calendar and share with our team.',
      dateLabel: 'Event Date',
      dateRequired: 'Please select an event date to continue.',
      step3Title: 'Estimated number of guests',
      guestRanges: [
        'Up to 50 Guests',
        '50 – 150 Guests',
        '150 – 300 Guests',
        '300 – 500 Guests',
        '500+ Guests',
      ],
      step4Title: 'Choose your preferred catering style',
      cateringStyles: [
        {
          id: 'Royal Buffet',
          title: 'Royal Buffet',
          desc: 'Ornate golden chafing stations, tiered displays, and full service flow.',
        },
        {
          id: 'Traditional Pakistani',
          title: 'Traditional Pakistani',
          desc: 'Authentic heritage vessels, brass accents, and warm dastarkhwan hospitality.',
        },
        {
          id: 'Premium Dining',
          title: 'Premium Dining',
          desc: 'Seated formal table service with candlelit tableware and golden cloches.',
        },
        {
          id: 'Elegant Food Presentation',
          title: 'Elegant Food Presentation',
          desc: 'Curated culinary stations with fresh florals and refined visual styling.',
        },
      ],
      step5Title: 'Your contact details',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Enter your full name',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: 'e.g. 0300 1234567',
      notesLabel: 'Additional Requirements (Optional)',
      notesPlaceholder: 'Venue city, timing, dietary notes, or setup preferences...',
      validationName: 'Please enter your full name.',
      validationPhone: 'Please enter a valid contact phone number.',
      summaryHeading: 'Event Summary Ready',
      icsDownloaded: 'Calendar reminder (.ics) downloaded.',
    },
    gallery: {
      eyebrow: 'Visual Portfolio',
      heading: 'Food & Event Gallery',
      subheading:
        'Illustrative visual references showcasing luxury buffet aesthetics, table styling, and Pakistani culinary presentation.',
      viewLabel: 'View',
      inquireCategory: 'Inquire About',
      closeLightbox: 'Close gallery preview',
      prevImage: 'Previous photograph',
      nextImage: 'Next photograph',
      filters: {
        all: 'All Showcase',
        wedding: 'Wedding Catering',
        mehndi: 'Mehndi',
        mayoun: 'Mayoun',
        walima: 'Walima',
        buffet: 'Buffet Setup',
        presentation: 'Food Presentation',
        desserts: 'Desserts',
        corporate: 'Corporate Events',
      },
      captions: {
        g1: 'Grand Royal Reception & Chandelier Dining Styling',
        g2: 'Golden Chafing Dish Buffet Choreography',
        g3: 'Candlelit Banquet Table with Brass Serving Cloches',
        g4: 'Tiered Black Marble & Gold Dessert Presentation',
        g5: 'Hammered Brass Handi & Charcoal Grill Platter',
        g6: 'Warm Evening Tableware & Floral Centerpiece Styling',
        g7: 'Traditional Mithai & Saffron Sweet Vessels',
        g8: 'Formal Corporate & Banquet Buffet Arrangement',
      },
    },
    transformation: {
      eyebrow: 'Venue Transformation',
      heading: 'From Empty Spaces to Extraordinary Dining Experiences',
      subheading:
        'Drag the slider to compare an unadorned banquet hall with a fully dressed royal dining arrangement.',
      beforeLabel: 'Before Setup',
      afterLabel: 'After Royal Styling',
      dragAria: 'Before and after venue transformation slider',
    },
    whyChoose: {
      eyebrow: 'Our Standards',
      heading: 'Why Choose NSK Caterers',
      subheading:
        'A disciplined commitment to flavor, visual poise, and courteous hospitality at every gathering.',
      features: [
        {
          title: 'Quality Food Presentation',
          desc: 'Carefully plated dishes, temperature-maintained serviceware, and harmonious table aesthetics.',
        },
        {
          title: 'Professional Event Setup',
          desc: 'Organized venue layout planning, punctual installation, and attentive coordination.',
        },
        {
          title: 'Elegant Buffet Arrangements',
          desc: 'Symmetrical buffet stations styled with polished metallic finishes and floral highlights.',
        },
        {
          title: 'Attention to Detail',
          desc: 'From cutlery alignment to garnish freshness, every small touch is handled intentionally.',
        },
        {
          title: 'Customized Event Planning',
          desc: 'Flexible arrangements tailored around your guest count, venue, and ceremony traditions.',
        },
        {
          title: 'Guest-Focused Hospitality',
          desc: 'Courteous, well-presented service staff dedicated to making every guest feel honored.',
        },
      ],
    },
    process: {
      eyebrow: 'How We Work',
      heading: 'Our Working Process',
      subheading:
        'Four structured steps from your initial WhatsApp message to a seamless celebration.',
      steps: [
        {
          num: '01',
          title: 'Contact Our Team',
          desc: 'Reach out via WhatsApp or phone with your event date and celebration type.',
        },
        {
          num: '02',
          title: 'Discuss Your Event',
          desc: 'Review guest count, menu preferences, venue layout, and hospitality requirements.',
        },
        {
          num: '03',
          title: 'Plan Catering & Setup',
          desc: 'We finalize buffet choreography, presentation styling, and execution schedules.',
        },
        {
          num: '04',
          title: 'Celebrate & Enjoy',
          desc: 'Welcome your guests with confidence while our team manages dining and service.',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Client Reflections',
      heading: 'Words From Our Hosts',
      emptyTitle: 'Verified Client Reflections Coming Soon',
      emptyBody:
        'We publish only verified client feedback. Have you hosted an event with NSK Caterers & Event Planner? Share your experience with our team.',
      shareFeedbackBtn: 'Share Feedback on WhatsApp',
      feedbackWhatsapp:
        'Assalam-o-Alaikum NSK Caterers! I would like to share feedback from our recent event.',
    },
    faq: {
      eyebrow: 'Common Questions',
      heading: 'Frequently Asked Questions',
      subheading:
        'Helpful answers as you prepare to plan your upcoming gathering.',
      items: [
        {
          q: 'How early should I book catering for my event?',
          a: 'We recommend contacting our team as soon as your event date and venue are tentative so we can check availability and begin planning your arrangements comfortably.',
        },
        {
          q: 'Can I discuss a customized catering menu?',
          a: 'Yes. Every celebration has its own traditions and preferences. You can discuss custom menu ideas, serving styles, and course combinations directly with our team.',
        },
        {
          q: 'Do you provide wedding catering?',
          a: 'Yes, we provide catering and event setup across wedding functions including Mehndi, Mayoun, Nikkah, Barat, and Walima receptions.',
        },
        {
          q: 'Can I inquire about buffet arrangements?',
          a: 'Of course. Reach out on WhatsApp to discuss buffet station layouts, chafing dish presentation, table styling, and service staffing.',
        },
        {
          q: 'How can I get a catering quotation?',
          a: 'Complete the five-step Event Catering Planner above or message us on WhatsApp with your event type, date, and estimated guest count for a tailored consultation.',
        },
        {
          q: 'Can I discuss catering requirements for a private event?',
          a: 'Yes, we welcome inquiries for intimate family dinners, birthdays, engagements, and corporate gatherings. Share your details with us to explore suitable options.',
        },
      ],
    },
    instagram: {
      eyebrow: 'Curated Moments',
      heading: 'Follow Our Celebrations',
      followBtn: 'Follow on Instagram',
    },
    contact: {
      eyebrow: 'Direct Booking Desk',
      heading: "Let's Make Your Next Celebration Extraordinary",
      subheading:
        'Connect directly with our team via WhatsApp or phone to discuss availability, menu preferences, and venue setup.',
      phoneLabel: 'Phone',
      whatsappLabel: 'WhatsApp',
      addressLabel: 'Address',
      cityLabel: 'City',
      socialLabel: 'Connect',
      chatBtn: 'Chat on WhatsApp',
      callBtn: 'Call Now',
      copyPhoneBtn: 'Copy Number',
      copiedPhone: 'Number Copied',
      copyAddressBtn: 'Copy Address',
      copiedAddress: 'Address Copied',
      directionsBtn: 'Get Directions',
      qrTitle: 'Scan for Instant WhatsApp Chat',
      qrSubtitle: 'Opens a direct consultation with NSK Caterers',
      whatsappMessage:
        'Assalam-o-Alaikum NSK Caterers & Event Planner! I would like to book a catering consultation.',
    },
    footer: {
      taglinePrimary: 'CATERERS & EVENT PLANNER',
      taglineSecondary: 'PREMIUM CATERING SERVICES',
      quickNav: 'Quick Navigation',
      servicesTitle: 'Catering Services',
      contactTitle: 'Direct Contact',
      urduClosing: 'آپ کی خوشیاں، ہماری بہترین مہمان نوازی',
      copyright: 'All rights reserved.',
    },
    floatingWhatsapp: {
      greeting:
        "Assalam-o-Alaikum! Planning an event? Let's discuss your catering requirements.",
      buttonAria: 'Chat with NSK Caterers on WhatsApp',
      dismissAria: 'Dismiss greeting',
      defaultMessage:
        "Assalam-o-Alaikum! I'm planning an event and would like to discuss catering requirements with NSK Caterers.",
    },
  },
  ur: {
    nav: {
      home: 'صفحہ اول',
      about: 'تعارف',
      services: 'کیٹرنگ سروسز',
      gallery: 'فوڈ گیلری',
      planner: 'ایونٹ پلاننگ',
      contact: 'رابطہ',
      bookWhatsapp: 'واٹس ایپ پر بکنگ',
      menuLabel: 'مینو کھولیں',
      closeMenuLabel: 'مینو بند کریں',
    },
    hero: {
      labels: ['کیٹرنگ', 'طعام', 'ایونٹ پلاننگ'],
      headlineStart: 'جہاں ',
      headlineHighlight: 'شاہانہ مہمان نوازی',
      headlineEnd: ' یادگار تقریبات سے ملتی ہے',
      supporting:
        'شاندار شادیوں کی ضیافتوں سے لے کر یادگار تقریبات تک، NSK Caterers آپ کے خاص مواقع پر بہترین فوڈ پریزنٹیشن، پرخلوص مہمان نوازی اور پروفیشنل ایونٹ پلاننگ پیش کرتا ہے۔',
      urduAccent: 'آپ کی خوشیوں میں ذائقہ اور شاہانہ مہمان نوازی',
      exploreBtn: 'ہماری کیٹرنگ دیکھیں',
      bookBtn: 'واٹس ایپ پر بک کریں',
      scrollHint: 'مزید دیکھنے کے لیے اسکرول کریں',
      whatsappMessage:
        'السلام علیکم NSK Caterers! میں اپنی آنے والی تقریب کے لیے کیٹرنگ اور ایونٹ پلاننگ کے حوالے سے معلومات لینا چاہتا ہوں۔',
    },
    marquee: [
      'شادی بیاہ',
      'مہندی',
      'مایوں',
      'نکاح',
      'ولیمہ',
      'منگنی',
      'سالگرہ کی تقریبات',
      'کارپوریٹ ایونٹس',
      'نجی اجتماعات',
    ],
    about: {
      eyebrow: 'NSK Caterers کا تعارف',
      heading: 'لاجواب ذائقہ۔ نفیس پیشکش۔ شاہانہ مہمان نوازی۔',
      lead: 'ہر تقریب ایسے طعام و انتظام کی مستحق ہے جو آپ کے مہمانوں کو عزت بخشے اور لمحات کو یادگار بنائے۔',
      body1:
        'NSK Caterers & Event Planner میں ہم ہر تقریب کو نہایت سلیقے اور توجہ کے ساتھ ترتیب دیتے ہیں—روایتی پاکستانی ذائقوں کو نفیس پریزنٹیشن، چمکتے ہوئے سرونگ برتنوں اور باوقار مہمان نوازی کے ساتھ پیش کیا جاتا ہے۔',
      body2:
        'چاہے ایک مختصر گھریلو نکاح ہو یا عظیم الشان ولیمہ ضیافت، ہماری ٹیم بوفے کی ترتیب، میزوں کی آرائش اور سروس کا ہر پہلو سنبھالتی ہے تاکہ میزبان اپنے مہمانوں کے ساتھ اطمینان سے وقت گزار سکیں۔',
      pillars: [
        'نفیس بوفے انتظامات',
        'پرخلوص مہمان نوازی',
        'ہم آہنگ ایونٹ اسٹائلنگ',
      ],
      cta: 'اپنی تقریب پر بات کریں',
      whatsappMessage:
        'السلام علیکم NSK Caterers! میں آپ کی کیٹرنگ اور ایونٹ پلاننگ سروسز کے بارے میں تفصیلات جاننا چاہتا ہوں۔',
    },
    services: {
      eyebrow: 'خصوصی خدمات',
      heading: 'ہماری کیٹرنگ سروسز',
      subheading:
        'آپ کی زندگی کے خاص اور یادگار مواقع کے لیے خصوصی فوڈ پریزنٹیشن اور ایونٹ کوآرڈینیشن۔',
      exploreLink: 'سروس دیکھیں',
      inquireBtn: 'واٹس ایپ پر پوچھیں',
      items: {
        wedding: {
          title: 'ویڈنگ کیٹرنگ',
          description:
            'شادی کی تقریبات کے لیے شاندار ضیافت، منظم مہمان سروس اور شاہانہ ڈائننگ انتظامات۔',
          whatsapp:
            'السلام علیکم NSK Caterers! میں ویڈنگ کیٹرنگ سروسز کے بارے میں معلومات چاہتا ہوں۔',
        },
        mehndiMayoun: {
          title: 'مہندی اور مایوں کیٹرنگ',
          description:
            'مہندی اور مایوں کی رنگین شاموں کے لیے روایتی اسٹیشنز اور دلکش فوڈ پریزنٹیشن۔',
          whatsapp:
            'السلام علیکم NSK Caterers! مجھے مہندی اور مایوں کیٹرنگ کے انتظامات کے لیے رابطہ کرنا ہے۔',
        },
        nikkahWalima: {
          title: 'نکاح اور ولیمہ کیٹرنگ',
          description:
            'پروقار بوفے اسٹیشنز، پھولوں کی آرائش اور شائستہ مہمان نوازی کے ساتھ یادگار استقبالیہ۔',
          whatsapp:
            'السلام علیکم NSK Caterers! براہ کرم نکاح اور ولیمہ کیٹرنگ کی تفصیلات فراہم کریں۔',
        },
        birthday: {
          title: 'سالگرہ کیٹرنگ',
          description:
            'خاندانی و نجی سالگرہ کی تقریبات کے لیے خصوصی مینو اور دلکش میٹھے کے انتظامات۔',
          whatsapp:
            'السلام علیکم NSK Caterers! میں برتھ ڈے پارٹی کیٹرنگ کے بارے میں معلومات لینا چاہتا ہوں۔',
        },
        corporate: {
          title: 'کارپوریٹ کیٹرنگ',
          description:
            'کانفرنسز، لانچ ایونٹس اور دفتری عشائیوں کے لیے بروقت اور باوقار بوفے سروس۔',
          whatsapp:
            'السلام علیکم NSK Caterers! میں کارپوریٹ کیٹرنگ کے حوالے سے مشاورت چاہتا ہوں۔',
        },
        private: {
          title: 'نجی تقریبات کیٹرنگ',
          description:
            'گھریلو دعوتوں، منگنی اور خاندانی اجتماعات کے لیے ذاتی توجہ کے ساتھ مکمل سروس۔',
          whatsapp:
            'السلام علیکم NSK Caterers! میں پرائیویٹ ایونٹ کیٹرنگ کے بارے میں پوچھنا چاہتا ہوں۔',
        },
        buffet: {
          title: 'بوفے انتظامات',
          description:
            'سنہری چمکتی ہوئی شیفنگ ڈشز، گرم روشنیوں اور تربیت یافتہ عملے کے ساتھ متوازن بوفے۔',
          whatsapp:
            'السلام علیکم NSK Caterers! میں بوفے انتظامات کے بارے میں معلومات چاہتا ہوں۔',
        },
        presentation: {
          title: 'فوڈ پریزنٹیشن اور سیٹ اپ',
          description:
            'میزوں کی خوبصورت آرائش، سنہری کلوچز اور تازہ پھولوں کے ساتھ دلکش ڈائننگ ماحول۔',
          whatsapp:
            'السلام علیکم NSK Caterers! میں فوڈ پریزنٹیشن اور سیٹ اپ کے بارے میں جاننا چاہتا ہوں۔',
        },
      },
    },
    food: {
      eyebrow: 'ذائقوں کا انتخاب',
      heading: 'ہماری فوڈ کلیکشن',
      subheading:
        'ہماری قابلِ ترمیم مینو کیٹیگریز دیکھیں۔ حتمی پکوان اور ترتیب آپ کی مشاورت کے دوران طے کیے جاتے ہیں۔',
      disclaimer:
        'ذیل میں دی گئی کیٹیگریز مشاورتی رہنمائی کے لیے ہیں—حتمی مینو ہماری ٹیم کے ساتھ طے کیا جاتا ہے۔',
      askBtn: 'اس مینو کے بارے میں پوچھیں',
      categories: {
        traditionalPakistani: {
          name: 'روایتی پاکستانی پکوان',
          description:
            'اصیل مصالحوں سے تیار کردہ کلاسک پکوان جو روایتی پیتل اور سنہری برتنوں میں پیش کیے جاتے ہیں۔',
        },
        bbqGrill: {
          name: 'بی بی کیو اور گرل',
          description:
            'کوئلوں پر تیار لذیذ سیخ کباب اور گرل پلاٹرز جو گرما گرم پیش کیے جاتے ہیں۔',
        },
        riceBiryani: {
          name: 'چاول اور بریانی',
          description:
            'زعفران اور خوشبودار مصالحوں سے مزین عمدہ باسمتی چاول اور خصوصی گارنش۔',
        },
        traditionalCurries: {
          name: 'روایتی سالن اور قورمہ',
          description:
            'دھیمی آنچ پر پکے ہوئے شاہی سالن جو خاندانی دعوتوں اور بوفے کے لیے موزوں ہیں۔',
        },
        appetizersStarters: {
          name: 'ایپیٹائزرز اور اسٹارٹرز',
          description:
            'مہمانوں کے استقبال کے لیے خستہ اور نفیس اسٹارٹرز کی دیدہ زیب ترتیب۔',
        },
        dessertsSweets: {
          name: 'میٹھے اور مٹھائیاں',
          description:
            'پستہ، زعفران اور ورقِ طلا سے سجے روایتی میٹھے اور خصوصی ڈیزرٹ اسٹیشنز۔',
        },
        beverages: {
          name: 'مشروبات',
          description:
            'موسمی استقبالیہ مشروبات، روایتی قہوہ و چائے اور میزوں پر مہمان سروس۔',
        },
      },
      whatsappTemplate:
        'السلام علیکم NSK Caterers! میں اس مینو کیٹیگری کے بارے میں معلومات چاہتا ہوں: ',
    },
    planner: {
      eyebrow: 'مکمل مشاورت',
      heading: 'ایونٹ کیٹرنگ پلانر',
      subheading:
        'اپنی تقریب کی تفصیلات پانچ آسان مراحل میں منتخب کریں اور براہِ راست واٹس ایپ پر بھیجیں۔',
      stepLabel: 'مرحلہ',
      ofLabel: 'از',
      prevBtn: 'پچھلا مرحلہ',
      nextBtn: 'اگلا مرحلہ',
      sendWhatsappBtn: 'واٹس ایپ پر انکوائری بھیجیں',
      saveDateBtn: 'تاریخ محفوظ کریں (.ICS)',
      resetBtn: 'دوبارہ شروع کریں',
      steps: [
        'تقریب کی قسم',
        'تقریب کی تاریخ',
        'مہمانوں کی تعداد',
        'کیٹرنگ انداز',
        'رابطہ تفصیلات',
      ],
      step1Title: 'آپ کس تقریب کی منصوبہ بندی کر رہے ہیں؟',
      eventTypes: [
        'شادی (Wedding)',
        'مہندی (Mehndi)',
        'مایوں (Mayoun)',
        'نکاح (Nikkah)',
        'ولیمہ (Walima)',
        'سالگرہ (Birthday)',
        'کارپوریٹ ایونٹ',
        'نجی تقریب',
        'دیگر',
      ],
      step2Title: 'تقریب کی مجوزہ تاریخ منتخب کریں',
      dateHint:
        'اپنے کیلنڈر میں یاددہانی محفوظ کرنے اور ہماری ٹیم کے ساتھ شیئر کرنے کے لیے تاریخ منتخب کریں۔',
      dateLabel: 'تقریب کی تاریخ',
      dateRequired: 'جاری رکھنے کے لیے براہ کرم تاریخ منتخب کریں۔',
      step3Title: 'مہمانوں کی متوقع تعداد',
      guestRanges: [
        '50 تک مہمان',
        '50 – 150 مہمان',
        '150 – 300 مہمان',
        '300 – 500 مہمان',
        '500+ مہمان',
      ],
      step4Title: 'پسندیدہ کیٹرنگ اسٹائل منتخب کریں',
      cateringStyles: [
        {
          id: 'Royal Buffet',
          title: 'شاہانہ بوفے',
          desc: 'سنہری شیفنگ ڈشز، کثیر سطحی ڈسپلے اور مکمل بوفے انتظامات۔',
        },
        {
          id: 'Traditional Pakistani',
          title: 'روایتی پاکستانی انداز',
          desc: 'اصیل پیتل کے برتن اور پرتپاک روایتی دسترخوان مہمان نوازی۔',
        },
        {
          id: 'Premium Dining',
          title: 'پریمیم سیٹڈ ڈائننگ',
          desc: 'شمعوں کی روشنی اور سنہری کلوچز کے ساتھ باوقار ٹیبل سروس۔',
        },
        {
          id: 'Elegant Food Presentation',
          title: 'نفیس فوڈ پریزنٹیشن',
          desc: 'تازہ پھولوں اور متوازن آرائش کے ساتھ خصوصی فوڈ اسٹیشنز۔',
        },
      ],
      step5Title: 'آپ کی رابطہ تفصیلات',
      fullNameLabel: 'پورا نام',
      fullNamePlaceholder: 'اپنا نام درج کریں',
      phoneLabel: 'فون / واٹس ایپ نمبر',
      phonePlaceholder: 'مثال: 0300 1234567',
      notesLabel: 'اضافی ہدایات (اختیاری)',
      notesPlaceholder: 'شہر، وقت، یا خصوصی ضروریات تحریر کریں...',
      validationName: 'براہ کرم اپنا نام درج کریں۔',
      validationPhone: 'براہ کرم درست فون نمبر درج کریں۔',
      summaryHeading: 'تقریب کا خلاصہ تیار ہے',
      icsDownloaded: 'کیلنڈر فائل (.ics) ڈاؤن لوڈ ہو گئی۔',
    },
    gallery: {
      eyebrow: 'بصری جھلکیاں',
      heading: 'فوڈ اور ایونٹ گیلری',
      subheading:
        'شاہانہ بوفے، میزوں کی آرائش اور پاکستانی طعام کی پریزنٹیشن کے تصوراتی بصری نمونے۔',
      viewLabel: 'دیکھیں',
      inquireCategory: 'استفسار کریں:',
      closeLightbox: 'تصویر بند کریں',
      prevImage: 'پچھلی تصویر',
      nextImage: 'اگلی تصویر',
      filters: {
        all: 'تمام تصاویر',
        wedding: 'ویڈنگ کیٹرنگ',
        mehndi: 'مہندی',
        mayoun: 'مایوں',
        walima: 'ولیمہ',
        buffet: 'بوفے سیٹ اپ',
        presentation: 'فوڈ پریزنٹیشن',
        desserts: 'میٹھے',
        corporate: 'کارپوریٹ ایونٹس',
      },
      captions: {
        g1: 'عظیم الشان استقبالیہ ہال اور فانوس ڈائننگ سیٹ اپ',
        g2: 'سنہری شیفنگ ڈشز اور بوفے کی دلکش ترتیب',
        g3: 'شمعوں اور سنہری کلوچز کے ساتھ شاہی ضیافت کی میز',
        g4: 'سیاہ ماربل اور گولڈ اسٹینڈز پر میٹھوں کی آرائش',
        g5: 'پیتل کی ہانڈی اور باربی کیو پلاٹر کی پیشکش',
        g6: 'تازہ پھولوں اور سنہری برتنوں کی ہم آہنگ سجاوٹ',
        g7: 'زعفرانی میٹھے اور روایتی مٹھائیوں کا اسٹیشن',
        g8: 'کارپوریٹ اور باوقار تقریبات کا بوفے انتظام',
      },
    },
    transformation: {
      eyebrow: 'ہال کی تبدیلی',
      heading: 'خالی ہال سے غیر معمولی ڈائننگ تجربات تک',
      subheading:
        'سلائیڈر کو گھما کر سادہ ہال اور شاہانہ کیٹرنگ و ڈائننگ سیٹ اپ کا فرق دیکھیں۔',
      beforeLabel: 'سیٹ اپ سے قبل',
      afterLabel: 'شاہانہ آرائش کے بعد',
      dragAria: 'پہلے اور بعد کی تبدیلی کا سلائیڈر',
    },
    whyChoose: {
      eyebrow: 'ہمارے اصول',
      heading: 'NSK Caterers کا انتخاب کیوں کریں',
      subheading:
        'ہر تقریب میں معیاری ذائقے، خوبصورت پیشکش اور باوقار مہمان نوازی کا عزم۔',
      features: [
        {
          title: 'معیاری فوڈ پریزنٹیشن',
          desc: 'نفاست سے سجی ڈشز، گرم سرونگ برتن اور متوازن میز کی آرائش۔',
        },
        {
          title: 'پروفیشنل ایونٹ سیٹ اپ',
          desc: 'منظم ہال پلاننگ، بروقت تیاری اور ذمہ دارانہ نگرانی۔',
        },
        {
          title: 'نفیس بوفے انتظامات',
          desc: 'سنہری فنش اور پھولوں کی سجاوٹ کے ساتھ متناسب بوفے اسٹیشنز۔',
        },
        {
          title: 'باریکیوں پر توجہ',
          desc: 'چمچوں کی ترتیب سے لے کر تازہ گارنش تک ہر جزو پر مکمل توجہ۔',
        },
        {
          title: 'حسبِ منشاء ایونٹ پلاننگ',
          desc: 'مہمانوں کی تعداد اور آپ کی روایات کے مطابق لچکدار انتظامات۔',
        },
        {
          title: 'مہمان نواز سروس',
          desc: 'خوش اخلاق اور تربیت یافتہ عملہ جو ہر مہمان کو خاص محسوس کرائے۔',
        },
      ],
    },
    process: {
      eyebrow: 'طریقہ کار',
      heading: 'ہمارا کام کرنے کا طریقہ',
      subheading:
        'پہلے رابطے سے لے کر کامیاب تقریب تک چار منظم مراحل۔',
      steps: [
        {
          num: '01',
          title: 'ہماری ٹیم سے رابطہ کریں',
          desc: 'واٹس ایپ یا فون کے ذریعے تقریب کی تاریخ اور نوعیت شیئر کریں۔',
        },
        {
          num: '02',
          title: 'تقریب پر مشاورت',
          desc: 'مہمانوں کی تعداد، مینو کی ترجیحات اور ہال کے انتظامات پر گفتگو کریں۔',
        },
        {
          num: '03',
          title: 'کیٹرنگ اور سیٹ اپ پلاننگ',
          desc: 'ہم بوفے ترتیب، پریزنٹیشن اسٹائل اور وقت کا حتمی شیڈول طے کرتے ہیں۔',
        },
        {
          num: '04',
          title: 'جشن منائیں اور لطف اندوز ہوں',
          desc: 'اطمینان سے مہمانوں کا استقبال کریں جبکہ ہماری ٹیم سروس سنبھالتی ہے۔',
        },
      ],
    },
    testimonials: {
      eyebrow: 'میزبانوں کے تاثرات',
      heading: 'کلائنٹس کی آراء',
      emptyTitle: 'تصدیق شدہ کلائنٹ آراء جلد شائع کی جائیں گی',
      emptyBody:
        'ہم صرف حقیقی اور تصدیق شدہ کلائنٹ تاثرات شائع کرتے ہیں۔ اگر آپ نے NSK Caterers کے ساتھ تقریب کا اہتمام کیا ہے تو اپنا تجربہ شیئر کریں۔',
      shareFeedbackBtn: 'واٹس ایپ پر رائے شیئر کریں',
      feedbackWhatsapp:
        'السلام علیکم NSK Caterers! میں اپنی حالیہ تقریب کے حوالے سے تاثرات شیئر کرنا چاہتا ہوں۔',
    },
    faq: {
      eyebrow: 'عمومی سوالات',
      heading: 'اکثر پوچھے جانے والے سوالات',
      subheading:
        'اپنی آنے والی تقریب کی تیاری کے لیے اہم معلومات۔',
      items: [
        {
          q: 'مجھے اپنی تقریب کے لیے کیٹرنگ کی بکنگ کتنی جلدی کرنی چاہیے؟',
          a: 'جیسے ہی آپ کی تقریب کی تاریخ اور مقام متوقع طور پر طے ہو، ہماری ٹیم سے رابطہ کریں تاکہ دستیابی اور انتظامات پر بروقت بات ہو سکے۔',
        },
        {
          q: 'کیا میں اپنی پسند کا کسٹمائزڈ مینو طے کر سکتا ہوں؟',
          a: 'جی ہاں۔ ہر تقریب منفرد ہوتی ہے، آپ ہماری ٹیم سے مینو کی ترجیحات اور سرونگ انداز پر براہِ راست مشاورت کر سکتے ہیں۔',
        },
        {
          q: 'کیا آپ شادی کی تقریبات کے لیے کیٹرنگ فراہم کرتے ہیں؟',
          a: 'جی ہاں، ہم مہندی، مایوں، نکاح، بارات اور ولیمہ سمیت شادی کی تمام تقریبات کے لیے کیٹرنگ اور سیٹ اپ فراہم کرتے ہیں۔',
        },
        {
          q: 'کیا میں بوفے انتظامات کے بارے میں معلومات لے سکتا ہوں؟',
          a: 'بالکل۔ بوفے لے آؤٹ، شیفنگ ڈشز کی پیشکش اور ٹیبل اسٹائلنگ کے لیے واٹس ایپ پر رابطہ کریں۔',
        },
        {
          q: 'کیٹرنگ کوٹیشن کیسے حاصل کی جا سکتی ہے؟',
          a: 'اس صفحے پر موجود پانچ مرحلہ ایونٹ پلانر استعمال کریں یا واٹس ایپ پر تقریب کی تفصیلات بھیج کر مشاورت حاصل کریں۔',
        },
        {
          q: 'کیا نجی تقریب کی ضروریات پر بات کی جا سکتی ہے؟',
          a: 'جی ہاں، ہم گھریلو دعوتوں، سالگرہ اور کارپوریٹ تقریبات کے لیے بھی مشاورت فراہم کرتے ہیں۔',
        },
      ],
    },
    instagram: {
      eyebrow: 'تازہ جھلکیاں',
      heading: 'ہماری تقریبات دیکھیں',
      followBtn: 'انسٹاگرام پر فالو کریں',
    },
    contact: {
      eyebrow: 'براہِ راست بکنگ ڈیسک',
      heading: 'آئیے آپ کی اگلی تقریب کو غیر معمولی بنائیں',
      subheading:
        'تاریخ کی دستیابی، مینو اور ہال سیٹ اپ پر بات کرنے کے لیے واٹس ایپ یا فون پر رابطہ کریں۔',
      phoneLabel: 'فون نمبر',
      whatsappLabel: 'واٹس ایپ',
      addressLabel: 'پتہ',
      cityLabel: 'شہر',
      socialLabel: 'سوشل لنکس',
      chatBtn: 'واٹس ایپ پر چیٹ کریں',
      callBtn: 'ابھی کال کریں',
      copyPhoneBtn: 'نمبر کاپی کریں',
      copiedPhone: 'نمبر کاپی ہو گیا',
      copyAddressBtn: 'پتہ کاپی کریں',
      copiedAddress: 'پتہ کاپی ہو گیا',
      directionsBtn: 'راستہ دیکھیں',
      qrTitle: 'فوری واٹس ایپ چیٹ کے لیے اسکین کریں',
      qrSubtitle: 'NSK Caterers سے براہِ راست رابطہ کھلتا ہے',
      whatsappMessage:
        'السلام علیکم NSK Caterers & Event Planner! میں کیٹرنگ مشاورت کے لیے رابطہ کرنا چاہتا ہوں۔',
    },
    footer: {
      taglinePrimary: 'CATERERS & EVENT PLANNER',
      taglineSecondary: 'PREMIUM CATERING SERVICES',
      quickNav: 'فوری روابط',
      servicesTitle: 'کیٹرنگ سروسز',
      contactTitle: 'براہِ راست رابطہ',
      urduClosing: 'آپ کی خوشیاں، ہماری بہترین مہمان نوازی',
      copyright: 'جملہ حقوق محفوظ ہیں۔',
    },
    floatingWhatsapp: {
      greeting:
        'السلام علیکم! کیا آپ کسی تقریب کی منصوبہ بندی کر رہے ہیں؟ آئیے کیٹرنگ پر بات کریں۔',
      buttonAria: 'NSK Caterers سے واٹس ایپ پر بات کریں',
      dismissAria: 'پیغام بند کریں',
      defaultMessage:
        'السلام علیکم! میں ایک تقریب کی منصوبہ بندی کر رہا ہوں اور NSK Caterers سے کیٹرنگ کے بارے میں بات کرنا چاہتا ہوں۔',
    },
  },
} as const;
