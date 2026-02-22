// Initialize AOS animations (guard for CDN failures)
if (window.AOS) {
  AOS.init({
    duration: 900,
    easing: "ease-out-quart",
    once: true,
    offset: 80,
  });
}

const translations = {
  ar: {
    page_title: "المفوض القضائي بمكناس | Huissier de Justice",
    meta_description: "موقع رسمي لمفوض قضائي (Huissier de Justice) بمكناس - خدمات تبليغ، تنفيذ، ومعاينات قانونية.",
    logo_alt: "شعار المكتب",
    loader_text: "مكتب المفوض القضائي",
    aria_call: "اتصال هاتفي",
    aria_whatsapp: "واتساب",
    aria_menu_toggle: "فتح القائمة",
    aria_lang_switch: "تبديل اللغة",
    brand_name: "المفوض القضائي بمكناس",
    brand_subtitle: "Huissier de Justice",
    nav_home: "الرئيسية",
    nav_about: "من نحن",
    nav_services: "الخدمات",
    nav_faq: "الأسئلة الشائعة",
    nav_contact: "اتصل بنا",
    hero_badge: "موثوقية قانونية رسمية",
    hero_title: "الأستاذ مراد بنمسعود مفوض قضائي بدائرة نفوذ محكمة الاستئناف بمكناس",
    hero_intro: "نحن مكتب مفوض قضائي (Huissier de Justice) متخصص في التبليغ القضائي، تنفيذ الأحكام، المعاينات القانونية، وإعداد المحاضر الرسمية وفق أعلى معايير الدقة والسرية.",
    hero_call_btn: "اتصال مباشر",
    hero_whatsapp_btn: "تواصل عبر واتساب",
    trust_verified: "معتمد رسميًا",
    trust_confidential: "سرية تامة",
    trust_expertise: "خبرة قضائية",
    slider_label: "معرض الخدمات",
    slide1_badge: "تبليغات رسمية",
    slide1_title: "تبليغ الأحكام والاستدعاءات",
    slide1_desc: "إجراءات دقيقة وموثقة وفق الإطار القانوني المغربي.",
    slide2_badge: "تنفيذ قضائي",
    slide2_title: "تنفيذ الأحكام والقرارات",
    slide2_desc: "متابعة ميدانية بإشراف مهني وبأعلى درجات الانضباط.",
    slide3_badge: "معاينات قانونية",
    slide3_title: "توثيق الوقائع والمعاينات",
    slide3_desc: "محاضر دقيقة تدعم الإجراءات الرسمية وتضمن الوضوح.",
    slide4_badge: "المفوض القضائي",
    slide4_title: "الأستاذ مراد بنمسعود",
    slide4_desc: "مفوض قضائي بدائرة نفوذ محكمة الاستئناف بمكناس.",
    slide5_badge: "مكتب الاستقبال",
    slide5_title: "فضاء مهني منظم",
    slide5_desc: "استقبال وتتبع الملفات في بيئة عمل احترافية.",
    slider_controls: "التحكم في الشرائح",
    slide_dot1: "الشريحة الأولى",
    slide_dot2: "الشريحة الثانية",
    slide_dot3: "الشريحة الثالثة",
    slide_dot4: "الشريحة الرابعة",
    slide_dot5: "الشريحة الخامسة",
    features_title: "قيمنا المهنية",
    features_subtitle: "نحن نركز على الثقة، الدقة، والالتزام الصارم بالقانون.",
    feature1_title: "نزاهة واستقلالية",
    feature1_desc: "التزام تام بالقانون والحياد في جميع الإجراءات.",
    feature2_title: "سرية وأمان",
    feature2_desc: "حماية بيانات المعنيين دون أي جمع أو تتبع.",
    feature3_title: "استجابة سريعة",
    feature3_desc: "تنفيذ الإجراءات ضمن الآجال القانونية بدقة ووضوح.",
    feature4_title: "تغطية محلية",
    feature4_desc: "خدمة ميدانية شاملة داخل مدينة مكناس والمناطق المجاورة.",
    about_title: "من نحن",
    about_name: "الأستاذ مراد بنمسعود مفوض قضائي بدائرة نفوذ محكمة الاستئناف بمكناس",
    about_desc: "مكتب مفوض قضائي بمكناس يعمل وفق الظهير المنظم للمهنة والقوانين المغربية. نواكب الأفراد والمؤسسات في الإجراءات القضائية مع وضوح كامل في التواصل.",
    about_item1: "تبليغ فعّال للأحكام والقرارات",
    about_item2: "تنفيذ ميداني بإشراف مهني",
    about_item3: "محاضر ومعاينات دقيقة",
    about_item4: "إرشاد إجرائي دون ضمانات قانونية",
    about_panel_title: "ثقة وطمأنينة",
    about_panel_desc: "نضمن وضوح الإجراءات وتوثيقها بما يتوافق مع الأطر القانونية.",
    panel_item1: "توثيق رسمي",
    panel_item2: "شفافية",
    panel_item3: "التزام بالآجال",
    services_title: "الخدمات",
    services_subtitle: "مجموعة متكاملة من الخدمات القضائية وفق المعايير المهنية.",
    service1_title: "التبليغات القضائية",
    service1_desc: "تبليغ الاستدعاءات والأحكام والمحاضر بشكل رسمي وموثق.",
    service2_title: "تنفيذ الأحكام",
    service2_desc: "الإشراف على إجراءات التنفيذ وفق القوانين المعمول بها.",
    service3_title: "معاينات قانونية",
    service3_desc: "معاينات ميدانية دقيقة لتوثيق الوقائع والأدلة.",
    service4_title: "محاضر رسمية",
    service4_desc: "إعداد محاضر موثقة ومعتمدة أمام الجهات المختصة.",
    service5_title: "إرشاد إجرائي",
    service5_desc: "توجيهات إجرائية عامة دون تقديم أي ضمانات قانونية.",
    domains_title: "مجالات اشتغال المفوض القضائي",
    domains_subtitle: "يعمل المفوض القضائي بعدة مجالات في ما يتعلق بخدمة المعاينة.",
    domains_badge_marrakech: "Huissier justice à Meknes",
    domain1_title: "معاينة وضعيات العقار",
    domain1_desc: "شقة / ضيعة / عمارة…",
    domain2_title: "معاينة اجتماع أو جمع عام",
    domain2_desc: "شركة / جمعية / سانديك / تعاونية",
    domain3_title: "معاينة فرز قرعة أو مسابقة",
    domain3_desc: "توثيق نتائج القرعة أو المسابقة بوضوح.",
    domain4_title: "معاينة وضعية منقول",
    domain4_desc: "سيارة / الآلات / سلع / تجهيزات",
    domain5_title: "معاينة على الوسائط الالكترونية",
    domain5_desc: "المواقع الالكترونية / اليوتوب / منشورات على الفايسبوك انستغرام / رسائل على تطبيقات الواتساب المسنجر / و البريد الالكتروني…",
    domain6_title: "معاينة المنع من الدخول لمقر العمل",
    domain6_desc: "توثيق واقعة المنع وفق الإجراءات القانونية.",
    faq_title: "الأسئلة الشائعة",
    faq_subtitle: "إجابات واضحة لأسئلة متكررة حول خدمات المفوض القضائي.",
    faq_q1: "ما هو دور المفوض القضائي؟",
    faq_a1: "هو مكلف بالتبليغ والتنفيذ والمعاينات وإعداد المحاضر وفق القانون.",
    faq_q2: "هل يمكنني طلب استشارة قانونية؟",
    faq_a2: "نوفر إرشادًا إجرائيًا عامًا فقط، دون تقديم أي ضمانات قانونية.",
    faq_q3: "كيف يتم تحديد الآجال؟",
    faq_a3: "نلتزم بالآجال المنصوص عليها قانونيًا ونوضحها للعميل عند التواصل.",
    faq_q4: "كيف أحجز موعدًا؟",
    faq_a4: "الحجز والتواصل يتمان فقط عبر الهاتف أو واتساب.",
    contact_title: "تواصل معنا",
    contact_subtitle: "نحن هنا لخدمتكم والإجابة عن استفساراتكم بسرعة واحترافية.",
    contact_call_title: "اتصال مباشر",
    contact_call_value: "+212 691-023284",
    contact_call_btn: "اتصل الآن",
    contact_whatsapp_title: "واتساب",
    contact_whatsapp_value: "رد سريع خلال أوقات العمل",
    contact_whatsapp_btn: "ابدأ المحادثة",
    contact_address_title: "العنوان",
    contact_address_value: "رقم 28 درب الشرفة الدريبة قرب محكمة الأسرة مكناس",
    contact_address_tag: "قريب من محكمة الأسرة",
    contact_notice: "لا توجد أي نماذج أو جمع للبيانات أو ملفات تعريف الارتباط في هذا الموقع.",
    map_title: "خريطة مكناس",
    footer_desc: "خدمات قضائية رسمية دقيقة وفق المعايير القانونية المغربية.",
    footer_links_title: "روابط أساسية",
    footer_contact_title: "معلومات التواصل",
    footer_contact_phone: "+212 691-023284",
    footer_contact_whatsapp: "واتساب متوفر",
    footer_contact_location: "رقم 28 درب الشرفة الدريبة قرب محكمة الأسرة مكناس",
    footer_rights: "© 2026 جميع الحقوق محفوظة.",
  },
  fr: {
    page_title: "Huissier de Justice à Meknès | Bureau officiel",
    meta_description: "Site officiel d'un huissier de justice à Meknès - notifications, exécution de jugements et constats.",
    logo_alt: "Logo du bureau",
    loader_text: "Bureau de l'huissier de justice",
    aria_call: "Appel téléphonique",
    aria_whatsapp: "WhatsApp",
    aria_menu_toggle: "Ouvrir le menu",
    aria_lang_switch: "Changer de langue",
    brand_name: "Huissier de Justice à Meknès",
    brand_subtitle: "Huissier de Justice",
    nav_home: "Accueil",
    nav_about: "À propos",
    nav_services: "Services",
    nav_faq: "FAQ",
    nav_contact: "Contact",
    hero_badge: "Fiabilité juridique officielle",
    hero_title: "Services d'un huissier de justice à Meknès",
    hero_intro: "Nous sommes un bureau d’huissier de justice spécialisé dans les notifications judiciaires, l’exécution des jugements, les constats et la rédaction de procès-verbaux officiels avec précision et confidentialité.",
    hero_call_btn: "Appel direct",
    hero_whatsapp_btn: "Contacter via WhatsApp",
    trust_verified: "Habilité officiellement",
    trust_confidential: "Confidentialité totale",
    trust_expertise: "Expertise judiciaire",
    slider_label: "Galerie des services",
    slide1_badge: "Notifications officielles",
    slide1_title: "Signification des jugements et convocations",
    slide1_desc: "Procédures rigoureuses et documentées conformes au cadre juridique marocain.",
    slide2_badge: "Exécution judiciaire",
    slide2_title: "Exécution des jugements et décisions",
    slide2_desc: "Suivi sur le terrain avec rigueur et discipline professionnelle.",
    slide3_badge: "Constats juridiques",
    slide3_title: "Constats et documentation des faits",
    slide3_desc: "Procès-verbaux précis soutenant les démarches officielles.",
    slide4_badge: "Huissier de justice",
    slide4_title: "Maître Morad Benmassaoud",
    slide4_desc: "Huissier de justice dans le ressort de la Cour d'appel de Meknès.",
    slide5_badge: "Bureau d'accueil",
    slide5_title: "Espace professionnel organisé",
    slide5_desc: "Accueil et suivi des dossiers dans un environnement professionnel.",
    slider_controls: "Contrôles du diaporama",
    slide_dot1: "Diapositive 1",
    slide_dot2: "Diapositive 2",
    slide_dot3: "Diapositive 3",
    slide_dot4: "Diapositive 4",
    slide_dot5: "Diapositive 5",
    features_title: "Nos valeurs professionnelles",
    features_subtitle: "Nous privilégions la confiance, la précision et le respect strict de la loi.",
    feature1_title: "Intégrité et indépendance",
    feature1_desc: "Respect total de la loi et neutralité dans toutes les procédures.",
    feature2_title: "Confidentialité et sécurité",
    feature2_desc: "Protection des données sans collecte ni suivi.",
    feature3_title: "Réactivité",
    feature3_desc: "Exécution des procédures dans les délais légaux avec clarté.",
    feature4_title: "Couverture locale",
    feature4_desc: "Interventions sur Meknès et les zones voisines.",
    about_title: "À propos",
    about_name: "Maître Morad Benmassaoud, huissier de justice dans le ressort de la Cour d'appel de Meknès.",
    about_desc: "Bureau d’huissier de justice à Meknès, opérant conformément au cadre réglementaire et aux lois marocaines. Nous accompagnons particuliers et entreprises avec une communication claire.",
    about_item1: "Signification efficace des jugements et décisions",
    about_item2: "Exécution sur le terrain sous supervision professionnelle",
    about_item3: "Procès-verbaux et constats précis",
    about_item4: "Orientation procédurale sans garanties juridiques",
    about_panel_title: "Confiance et sérénité",
    about_panel_desc: "Nous assurons des procédures claires et une documentation conforme aux cadres légaux.",
    panel_item1: "Documentation officielle",
    panel_item2: "Transparence",
    panel_item3: "Respect des délais",
    services_title: "Services",
    services_subtitle: "Une gamme complète de services judiciaires selon les normes professionnelles.",
    service1_title: "Notifications judiciaires",
    service1_desc: "Signification des convocations, jugements et procès-verbaux de manière officielle.",
    service2_title: "Exécution des jugements",
    service2_desc: "Supervision des procédures d’exécution selon la réglementation en vigueur.",
    service3_title: "Constats juridiques",
    service3_desc: "Constats sur le terrain pour documenter les faits et preuves.",
    service4_title: "Procès-verbaux officiels",
    service4_desc: "Rédaction de procès-verbaux certifiés auprès des autorités compétentes.",
    service5_title: "Orientation procédurale",
    service5_desc: "Orientations procédurales générales sans garantie juridique.",
    domains_title: "Domaines d'intervention de l'huissier",
    domains_subtitle: "L'huissier intervient dans plusieurs domaines liés aux constats.",
    domains_badge_marrakech: "Huissier justice à Meknes",
    domain1_title: "Constat de situations immobilières",
    domain1_desc: "Appartement / ferme / immeuble…",
    domain2_title: "Constat de réunion ou assemblée générale",
    domain2_desc: "Entreprise / association / syndic / coopérative",
    domain3_title: "Constat de tirage au sort ou concours",
    domain3_desc: "Documentation claire des résultats du tirage ou du concours.",
    domain4_title: "Constat de biens meubles",
    domain4_desc: "Voiture / machines / marchandises / équipements",
    domain5_title: "Constat sur supports électroniques",
    domain5_desc: "Sites web / YouTube / publications Facebook & Instagram / messages WhatsApp & Messenger / e-mails…",
    domain6_title: "Constat d'interdiction d'accès au lieu de travail",
    domain6_desc: "Documentation de l'interdiction selon les procédures légales.",
    faq_title: "Questions fréquentes",
    faq_subtitle: "Réponses claires aux questions fréquentes sur nos services.",
    faq_q1: "Quel est le rôle de l’huissier de justice ?",
    faq_a1: "Il est chargé de la signification, de l’exécution, des constats et des procès-verbaux conformément à la loi.",
    faq_q2: "Puis-je demander une consultation juridique ?",
    faq_a2: "Nous fournissons uniquement une orientation procédurale générale, sans garantie juridique.",
    faq_q3: "Comment les délais sont-ils fixés ?",
    faq_a3: "Nous respectons les délais prévus par la loi et les expliquons lors du contact.",
    faq_q4: "Comment prendre rendez-vous ?",
    faq_a4: "La prise de rendez-vous se fait uniquement par téléphone ou WhatsApp.",
    contact_title: "Contactez-nous",
    contact_subtitle: "Nous sommes à votre écoute pour répondre rapidement et avec professionnalisme.",
    contact_call_title: "Appel direct",
    contact_call_value: "+212 691-023284",
    contact_call_btn: "Appeler maintenant",
    contact_whatsapp_title: "WhatsApp",
    contact_whatsapp_value: "Réponse rapide pendant les heures de travail",
    contact_whatsapp_btn: "Démarrer la discussion",
    contact_address_title: "Adresse",
    contact_address_value: "رقم 28 درب الشرفة الدريبة قرب محكمة الأسرة مكناس",
    contact_address_tag: "Près du Tribunal de la famille",
    contact_notice: "Aucun formulaire, aucune collecte de données et aucun cookie sur ce site.",
    map_title: "Carte de Meknès",
    footer_desc: "Services officiels rigoureux selon les normes juridiques marocaines.",
    footer_links_title: "Liens rapides",
    footer_contact_title: "Contact",
    footer_contact_phone: "+212 691-023284",
    footer_contact_whatsapp: "WhatsApp disponible",
    footer_contact_location: "رقم 28 درب الشرفة الدريبة قرب محكمة الأسرة مكناس",
    footer_rights: "© 2026 Tous droits réservés",
  },
  en: {
    page_title: "Judicial Commissioner in Meknes | Official Office",
    meta_description: "Official website of a judicial commissioner (Huissier de Justice) in Meknes - notifications, enforcement, and legal inspections.",
    logo_alt: "Office logo",
    loader_text: "Judicial Commissioner Office",
    aria_call: "Phone call",
    aria_whatsapp: "WhatsApp",
    aria_menu_toggle: "Open menu",
    aria_lang_switch: "Change language",
    brand_name: "Judicial Commissioner in Meknes",
    brand_subtitle: "Huissier de Justice",
    nav_home: "Home",
    nav_about: "About Us",
    nav_services: "Services",
    nav_faq: "FAQ",
    nav_contact: "Contact",
    hero_badge: "Official legal reliability",
    hero_title: "Professional judicial commissioner services in Meknes",
    hero_intro: "We are a judicial commissioner (Huissier de Justice) office specializing in court notifications, judgment enforcement, legal inspections, and official reports with high accuracy and confidentiality.",
    hero_call_btn: "Direct call",
    hero_whatsapp_btn: "Contact via WhatsApp",
    trust_verified: "Officially accredited",
    trust_confidential: "Full confidentiality",
    trust_expertise: "Judicial expertise",
    slider_label: "Service gallery",
    slide1_badge: "Official notifications",
    slide1_title: "Service of judgments and summons",
    slide1_desc: "Precise, documented procedures aligned with the Moroccan legal framework.",
    slide2_badge: "Judicial enforcement",
    slide2_title: "Enforcement of judgments and decisions",
    slide2_desc: "Field follow-up with professional oversight and discipline.",
    slide3_badge: "Legal inspections",
    slide3_title: "Documentation of facts and inspections",
    slide3_desc: "Accurate reports supporting official procedures.",
    slide4_badge: "Judicial commissioner",
    slide4_title: "Mr. Morad Benmassaoud",
    slide4_desc: "Judicial commissioner within the jurisdiction of the Court of Appeal of Meknes.",
    slide5_badge: "Reception office",
    slide5_title: "Organized professional space",
    slide5_desc: "Reception and case follow-up in a professional setting.",
    slider_controls: "Slider controls",
    slide_dot1: "Slide 1",
    slide_dot2: "Slide 2",
    slide_dot3: "Slide 3",
    slide_dot4: "Slide 4",
    slide_dot5: "Slide 5",
    features_title: "Our Professional Values",
    features_subtitle: "We focus on trust, precision, and strict compliance with the law.",
    feature1_title: "Integrity and independence",
    feature1_desc: "Full commitment to the law and neutrality in all procedures.",
    feature2_title: "Confidentiality and security",
    feature2_desc: "Data protection with no collection or tracking.",
    feature3_title: "Fast response",
    feature3_desc: "Execution within legal deadlines with clarity and accuracy.",
    feature4_title: "Local coverage",
    feature4_desc: "Comprehensive field service across Meknes and nearby areas.",
    about_title: "About Us",
    about_name: "Mr. Morad Benmassaoud, judicial commissioner within the jurisdiction of the Court of Appeal of Meknes.",
    about_desc: "A judicial commissioner office in Meknes operating under Moroccan regulations and laws. We support individuals and institutions with clear communication throughout legal procedures.",
    about_item1: "Effective service of judgments and decisions",
    about_item2: "Field execution under professional supervision",
    about_item3: "Accurate reports and inspections",
    about_item4: "Procedural guidance without legal guarantees",
    about_panel_title: "Trust and reassurance",
    about_panel_desc: "We ensure clear procedures and documentation that comply with legal frameworks.",
    panel_item1: "Official documentation",
    panel_item2: "Transparency",
    panel_item3: "Timely commitment",
    services_title: "Services",
    services_subtitle: "A complete set of judicial services in line with professional standards.",
    service1_title: "Court notifications",
    service1_desc: "Official service of summons, judgments, and reports.",
    service2_title: "Judgment enforcement",
    service2_desc: "Supervision of enforcement procedures under applicable laws.",
    service3_title: "Legal inspections",
    service3_desc: "Field inspections to document facts and evidence.",
    service4_title: "Official reports",
    service4_desc: "Preparation of certified reports for competent authorities.",
    service5_title: "Procedural guidance",
    service5_desc: "General procedural guidance without legal guarantees.",
    domains_title: "Fields of Work of the Judicial Commissioner",
    domains_subtitle: "The judicial commissioner operates in several areas related to legal inspections.",
    domains_badge_marrakech: "Huissier justice à Meknes",
    domain1_title: "Inspection of real estate situations",
    domain1_desc: "Apartment / farm / building…",
    domain2_title: "Inspection of meetings or general assemblies",
    domain2_desc: "Company / association / syndic / cooperative",
    domain3_title: "Inspection of a draw or competition",
    domain3_desc: "Clear documentation of draw or contest results.",
    domain4_title: "Inspection of movable assets",
    domain4_desc: "Car / machinery / goods / equipment",
    domain5_title: "Inspection on electronic media",
    domain5_desc: "Websites / YouTube / Facebook & Instagram posts / WhatsApp & Messenger messages / emails…",
    domain6_title: "Inspection of denial of workplace access",
    domain6_desc: "Documenting the denial according to legal procedures.",
    faq_title: "Frequently Asked Questions",
    faq_subtitle: "Clear answers to common questions about our services.",
    faq_q1: "What is the role of a judicial commissioner?",
    faq_a1: "They handle service, enforcement, inspections, and official reports under the law.",
    faq_q2: "Can I request legal advice?",
    faq_a2: "We provide general procedural guidance only, without legal guarantees.",
    faq_q3: "How are deadlines determined?",
    faq_a3: "We adhere to legal deadlines and clarify them during contact.",
    faq_q4: "How do I book an appointment?",
    faq_a4: "Booking and contact are only by phone or WhatsApp.",
    contact_title: "Contact Us",
    contact_subtitle: "We are here to serve you and respond quickly and professionally.",
    contact_call_title: "Direct call",
    contact_call_value: "+212 691-023284",
    contact_call_btn: "Call now",
    contact_whatsapp_title: "WhatsApp",
    contact_whatsapp_value: "Fast response during working hours",
    contact_whatsapp_btn: "Start chat",
    contact_address_title: "Address",
    contact_address_value: "رقم 28 درب الشرفة الدريبة قرب محكمة الأسرة مكناس",
    contact_address_tag: "Near the Family Court",
    contact_notice: "No forms, no data collection, and no cookies on this website.",
    map_title: "Map of Meknes",
    footer_desc: "Precise official services aligned with Moroccan legal standards.",
    footer_links_title: "Quick Links",
    footer_contact_title: "Contact",
    footer_contact_phone: "+212 691-023284",
    footer_contact_whatsapp: "WhatsApp available",
    footer_contact_location: "رقم 28 درب الشرفة الدريبة قرب محكمة الأسرة مكناس",
    footer_rights: "© 2026 All rights reserved",
  },
  es: {
    page_title: "Comisionado Judicial en Meknes | Oficina oficial",
    meta_description: "Sitio oficial de un comisionado judicial (Huissier de Justice) en Meknes: notificaciones, ejecución de sentencias e inspecciones legales.",
    logo_alt: "Logo de la oficina",
    loader_text: "Oficina del comisionado judicial",
    aria_call: "Llamada telefónica",
    aria_whatsapp: "WhatsApp",
    aria_menu_toggle: "Abrir menú",
    aria_lang_switch: "Cambiar idioma",
    brand_name: "Comisionado Judicial en Meknes",
    brand_subtitle: "Huissier de Justice",
    nav_home: "Inicio",
    nav_about: "Quiénes somos",
    nav_services: "Servicios",
    nav_faq: "Preguntas frecuentes",
    nav_contact: "Contacto",
    hero_badge: "Fiabilidad legal oficial",
    hero_title: "Servicios profesionales de comisionado judicial en Meknes",
    hero_intro: "Somos una oficina de comisionado judicial (Huissier de Justice) especializada en notificaciones judiciales, ejecución de sentencias, inspecciones legales y actas oficiales con alta precisión y confidencialidad.",
    hero_call_btn: "Llamada directa",
    hero_whatsapp_btn: "Contactar por WhatsApp",
    trust_verified: "Oficialmente acreditado",
    trust_confidential: "Confidencialidad total",
    trust_expertise: "Experiencia judicial",
    slider_label: "Galería de servicios",
    slide1_badge: "Notificaciones oficiales",
    slide1_title: "Notificación de sentencias y citaciones",
    slide1_desc: "Procedimientos precisos y documentados conforme al marco legal marroquí.",
    slide2_badge: "Ejecución judicial",
    slide2_title: "Ejecución de sentencias y resoluciones",
    slide2_desc: "Seguimiento en campo con supervisión profesional.",
    slide3_badge: "Inspecciones legales",
    slide3_title: "Documentación de hechos e inspecciones",
    slide3_desc: "Actas precisas que respaldan los procedimientos oficiales.",
    slide4_badge: "Comisionado judicial",
    slide4_title: "Sr. Morad Benmassaoud",
    slide4_desc: "Comisionado judicial en el ámbito de la Corte de Apelación de Meknes.",
    slide5_badge: "Oficina de recepción",
    slide5_title: "Espacio profesional organizado",
    slide5_desc: "Atención y seguimiento de expedientes en un entorno profesional.",
    slider_controls: "Controles del carrusel",
    slide_dot1: "Diapositiva 1",
    slide_dot2: "Diapositiva 2",
    slide_dot3: "Diapositiva 3",
    slide_dot4: "Diapositiva 4",
    slide_dot5: "Diapositiva 5",
    features_title: "Nuestros valores profesionales",
    features_subtitle: "Nos enfocamos en la confianza, la precisión y el estricto cumplimiento de la ley.",
    feature1_title: "Integridad e independencia",
    feature1_desc: "Compromiso total con la ley y neutralidad en todos los procedimientos.",
    feature2_title: "Confidencialidad y seguridad",
    feature2_desc: "Protección de datos sin recopilación ni seguimiento.",
    feature3_title: "Respuesta rápida",
    feature3_desc: "Ejecución dentro de los plazos legales con claridad.",
    feature4_title: "Cobertura local",
    feature4_desc: "Servicio de campo integral en Meknes y zonas cercanas.",
    about_title: "Quiénes somos",
    about_name: "Sr. Morad Benmassaoud, comisionado judicial en el ámbito de la Corte de Apelación de Meknes.",
    about_desc: "Oficina de comisionado judicial en Meknes que opera conforme a la normativa y las leyes marroquíes. Acompañamos a particulares e instituciones con comunicación clara.",
    about_item1: "Notificación eficaz de sentencias y decisiones",
    about_item2: "Ejecución en campo con supervisión profesional",
    about_item3: "Actas e inspecciones precisas",
    about_item4: "Orientación procedimental sin garantías legales",
    about_panel_title: "Confianza y tranquilidad",
    about_panel_desc: "Garantizamos procedimientos claros y documentación conforme a los marcos legales.",
    panel_item1: "Documentación oficial",
    panel_item2: "Transparencia",
    panel_item3: "Compromiso con los plazos",
    services_title: "Servicios",
    services_subtitle: "Conjunto completo de servicios judiciales conforme a las normas profesionales.",
    service1_title: "Notificaciones judiciales",
    service1_desc: "Notificación oficial de citaciones, sentencias y actas.",
    service2_title: "Ejecución de sentencias",
    service2_desc: "Supervisión de los procedimientos de ejecución según la normativa vigente.",
    service3_title: "Inspecciones legales",
    service3_desc: "Inspecciones de campo para documentar hechos y pruebas.",
    service4_title: "Actas oficiales",
    service4_desc: "Redacción de actas certificadas ante las autoridades competentes.",
    service5_title: "Orientación procedimental",
    service5_desc: "Orientación procedimental general sin garantías legales.",
    domains_title: "Áreas de actuación del comisionado judicial",
    domains_subtitle: "El comisionado judicial trabaja en varias áreas relacionadas con las inspecciones legales.",
    domains_badge_marrakech: "Huissier justice à Meknes",
    domain1_title: "Inspección de situaciones inmobiliarias",
    domain1_desc: "Apartamento / finca / edificio…",
    domain2_title: "Inspección de reuniones o asambleas generales",
    domain2_desc: "Empresa / asociación / síndico / cooperativa",
    domain3_title: "Inspección de sorteo o concurso",
    domain3_desc: "Documentación clara de los resultados del sorteo o concurso.",
    domain4_title: "Inspección de bienes muebles",
    domain4_desc: "Coche / máquinas / mercancías / equipos",
    domain5_title: "Inspección en medios electrónicos",
    domain5_desc: "Sitios web / YouTube / publicaciones de Facebook e Instagram / mensajes de WhatsApp y Messenger / correos electrónicos…",
    domain6_title: "Inspección por prohibición de acceso al lugar de trabajo",
    domain6_desc: "Documentación de la prohibición según los procedimientos legales.",
    faq_title: "Preguntas frecuentes",
    faq_subtitle: "Respuestas claras a preguntas comunes sobre nuestros servicios.",
    faq_q1: "¿Cuál es el papel del comisionado judicial?",
    faq_a1: "Se encarga de notificaciones, ejecución, inspecciones y actas oficiales según la ley.",
    faq_q2: "¿Puedo solicitar asesoría jurídica?",
    faq_a2: "Ofrecemos solo orientación procedimental general, sin garantías legales.",
    faq_q3: "¿Cómo se determinan los plazos?",
    faq_a3: "Respetamos los plazos legales y los explicamos al contactar.",
    faq_q4: "¿Cómo reservo una cita?",
    faq_a4: "La reserva y el contacto son solo por teléfono o WhatsApp.",
    contact_title: "Contáctanos",
    contact_subtitle: "Estamos aquí para ayudarte y responder con rapidez y profesionalismo.",
    contact_call_title: "Llamada directa",
    contact_call_value: "+212 691-023284",
    contact_call_btn: "Llamar ahora",
    contact_whatsapp_title: "WhatsApp",
    contact_whatsapp_value: "Respuesta rápida en horario laboral",
    contact_whatsapp_btn: "Iniciar chat",
    contact_address_title: "Dirección",
    contact_address_value: "رقم 28 درب الشرفة الدريبة قرب محكمة الأسرة مكناس",
    contact_address_tag: "Cerca del Tribunal de Familia",
    contact_notice: "Sin formularios, sin recopilación de datos y sin cookies en este sitio.",
    map_title: "Mapa de Meknes",
    footer_desc: "Servicios oficiales precisos según los estándares legales marroquíes.",
    footer_links_title: "Enlaces rápidos",
    footer_contact_title: "Contacto",
    footer_contact_phone: "+212 691-023284",
    footer_contact_whatsapp: "WhatsApp disponible",
    footer_contact_location: "رقم 28 درب الشرفة الدريبة قرب محكمة الأسرة مكناس",
    footer_rights: "© 2026 Todos los derechos reservados",
  },
};

const applyTranslations = (lang) => {
  const dict = translations[lang];
  if (!dict) return;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria;
    if (dict[key]) {
      el.setAttribute("aria-label", dict[key]);
    }
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.dataset.i18nTitle;
    if (dict[key]) {
      el.setAttribute("title", dict[key]);
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.dataset.i18nAlt;
    if (dict[key]) {
      el.setAttribute("alt", dict[key]);
    }
  });

  document.querySelectorAll("[data-i18n-content]").forEach((el) => {
    const key = el.dataset.i18nContent;
    if (dict[key]) {
      el.setAttribute("content", dict[key]);
    }
  });

  if (dict.page_title) {
    document.title = dict.page_title;
  }
};

const setLanguage = (lang) => {
  if (!translations[lang]) return;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  applyTranslations(lang);

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  localStorage.setItem("siteLang", lang);
};

const initialLang = localStorage.getItem("siteLang") || "ar";
setLanguage(initialLang);

// Page load animation
window.addEventListener("load", () => {
  const loader = document.getElementById("page-loader");
  if (loader) {
    loader.classList.add("hidden");
  }
});

// Language switcher
document.querySelectorAll(".lang-switch button").forEach((btn) => {
  btn.addEventListener("click", () => {
    setLanguage(btn.dataset.lang);
  });
});

// Mobile navigation toggle
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.getElementById("mobile-nav");

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    mobileNav.setAttribute("aria-hidden", String(!isOpen));
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      mobileNav.setAttribute("aria-hidden", "true");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Simple slider
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let currentSlide = 0;

const showSlide = (index) => {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
  currentSlide = index;
};

if (slides.length && dots.length) {
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
  });

  setInterval(() => {
    const nextIndex = (currentSlide + 1) % slides.length;
    showSlide(nextIndex);
  }, 5000);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  lastScroll = currentScroll;
});

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll(".card, .feature-grid article, .domain-card, .faq-item, .contact-card").forEach((el) => {
  observer.observe(el);
});

// Smooth icon animations on scroll
const iconObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const icon = entry.target.querySelector(".card-icon, .icon, .domain-icon");
      if (icon) {
        icon.style.animation = "scaleIn 0.5s ease-out";
      }
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".card, .feature-grid article, .domain-card").forEach((el) => {
  iconObserver.observe(el);
});

// Optional: subtle icon hover animation for all icons in cards
const interactiveCards = document.querySelectorAll(".card, .feature-grid article, .contact-card, .domain-card");
interactiveCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    const icon = card.querySelector("i, svg");
    if (icon) {
      icon.style.transform = "scale(1.08)";
    }
  });
  card.addEventListener("mouseleave", () => {
    const icon = card.querySelector("i, svg");
    if (icon) {
      icon.style.transform = "";
    }
  });
});

