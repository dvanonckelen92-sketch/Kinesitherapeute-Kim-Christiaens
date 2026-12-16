import type { Dictionary } from './types';
import { ROUTES } from './routes';
import { SITE } from '../consts';

export const nl: Dictionary = {
  lang: 'nl',
  htmlLang: 'nl-BE',
  areaServed: ['Heers', 'Sint-Truiden', 'Haspengouw'],
  nav: {
    home: 'Home',
    about: 'Over Kim',
    pelvic: 'Pelvic health',
    pelvicHome: 'Overzicht pelvic health',
    pelvicWomen: 'Vrouwen',
    pelvicMen: 'Mannen',
    pelvicChildren: 'Kinderen',
    hormones: 'Hormonen en levensfasen',
    movement: 'Bewegen en sport',
    lectures: 'Lezingen en workshops',
    practical: 'Praktische info',
    contact: 'Contact',
    menu: 'Menu',
    closeMenu: 'Menu sluiten',
    skipToContent: 'Ga naar de inhoud',
    breadcrumb: 'Kruimelpad',
    switchLang: 'Bekijk deze pagina in het Frans',
  },
  cta: {
    call: 'Bel nu',
    email: 'Stuur een e-mail',
    mailKim: 'Mail Kim',
    contact: 'Maak een afspraak',
    discover: 'Meer weten',
    allServices: 'Alle begeleiding',
    backHome: 'Terug naar home',
  },
  footer: {
    tagline: 'Pelvic health, hormonale gezondheid en bewegen in Heers, regio Sint-Truiden en Haspengouw.',
    servicesTitle: 'Begeleiding',
    contactTitle: 'Contact',
    rights: 'Alle rechten voorbehouden.',
    privacyLink: 'Privacybeleid',
    legalLink: 'Wettelijke vermeldingen',
    madeBy: 'Website door',
    madeByLink: 'Coop Consult',
  },
  home: {
    metaTitle: 'Bekkenbodem, hormonen en bewegen | The Happy Floor',
    metaDescription:
      'Kim Christiaens begeleidt vrouwen, mannen en kinderen bij pelvic health, hormonale levensfasen en bewegen. Praktijk in Heers, regio Sint-Truiden en Haspengouw.',
    heroTagline: SITE.descriptor,
    heroTitle: 'Je lichaam begrijpen. Voelen. Bewegen. Vertrouwen.',
    heroIntro: [
      'Welkom. Ik ben Kim Christiaens, kinesitherapeute gespecialiseerd in pelvic health, hormonale gezondheid en bewegen. Wat begon vanuit mijn passie voor de bekkenbodem, groeide uit tot een bredere kijk op het lichaam: hormonen, ademhaling, beweging, kracht, slaap, stress, herstel en seksualiteit zijn allemaal met elkaar verbonden.',
      'Ik begeleid vrouwen, mannen en kinderen bij klachten die vaak een grote invloed hebben op het dagelijkse leven, maar waarover niet altijd gemakkelijk gesproken wordt. Denk aan urineverlies, pijn, verzakkingsklachten, plas- en stoelgangproblemen, seksuele klachten of veranderingen tijdens en na een zwangerschap, in de perimenopauze en de menopauze.',
      'Daarbij kijk ik verder dan de plaats waar je je klacht voelt. Ademhaling, beweging, kracht, spanning, slaap, herstel, hormonen en dagelijkse belasting kunnen allemaal meespelen. Samen zoeken we naar wat jij nodig hebt om je lichaam beter te begrijpen, vrijer te bewegen en opnieuw te vertrouwen in wat het kan.',
    ],
    heroSecondaryCta: 'Ontdek mijn aanpak',
    servicesTitle: 'Waarmee kan ik je helpen',
    services: [
      {
        title: 'Pelvic health',
        description: 'Begeleiding bij klachten van bekkenbodem, blaas, darmen, pijn en seksualiteit, voor vrouwen, mannen en kinderen.',
        href: ROUTES.pelvic.nl,
      },
      {
        title: 'Hormonen en levensfasen',
        description: 'Inzicht en ondersteuning bij lichamelijke veranderingen doorheen cyclus, zwangerschap, perimenopauze en menopauze.',
        href: ROUTES.hormones.nl,
      },
      {
        title: 'Bewegen en sport',
        description: 'Gericht werken aan kracht, herstel, coördinatie en vertrouwen in bewegen, ook na blessures of zwangerschap.',
        href: ROUTES.movement.nl,
      },
      {
        title: 'Lezingen en workshops',
        description: 'Begrijpelijke kennis, herkenning en concrete handvatten voor groepen, sporters en zorgprofessionals.',
        href: ROUTES.lectures.nl,
      },
    ],
    wholeBodyTitle: 'Een bekkenbodem staat nooit op zichzelf',
    wholeBodyText: [
      'Een klacht ontstaat zelden door één spier die simpelweg te zwak of te gespannen is. Hoe je ademt, beweegt, herstelt en omgaat met belasting speelt mee. Ook hormonale veranderingen, stress, slaap, eerdere ervaringen en de fase van je leven kunnen invloed hebben.',
      'Daarom start begeleiding voor mij met luisteren, onderzoeken en uitleggen. Van daaruit bouwen we een aanpak op die past bij jouw lichaam, jouw verhaal en jouw doelen.',
    ],
    approachTitle: 'Mijn manier van werken',
    approachItems: [
      'Tijd en aandacht voor jouw verhaal',
      'Duidelijke uitleg over wat er in je lichaam gebeurt',
      'Onderzoek en behandeling afgestemd op jouw hulpvraag',
      'Concrete oefeningen en handvatten voor thuis',
      'Samenwerken met artsen en andere zorgverleners wanneer dat zinvol is',
    ],
    brandStoryTitle: 'The Happy Floor is mijn bredere verhaal',
    brandStoryText: [
      'The Happy Floor groeide vanuit mijn passie voor de bekkenbodem en vat samen hoe ik vandaag naar gezondheid kijk. Mijn werk gaat over alles wat met je bekkenbodem verbonden is: hormonen, ademhaling, beweging, kracht, herstel, seksualiteit en je goed voelen in je lichaam.',
      'De naam verbindt mijn begeleiding, [lezingen, workshops](lectures) en Instagram in één herkenbaar verhaal. Waar je mij ook tegenkomt, je mag dezelfde warme, deskundige en brede benadering verwachten. Volg @thehappyfloorandmore op Instagram voor inzichten, herkenbare verhalen en praktische informatie.',
    ],
    instagramCta: 'Volg op Instagram',
    ctaTitle: 'Klaar om kennis te maken?',
    ctaText: 'Neem gerust contact op voor een afspraak of met al je vragen. Ik help je graag verder.',
  },
  about: {
    metaTitle: 'Over Kim Christiaens | The Happy Floor',
    metaDescription:
      'Kim Christiaens is kinesitherapeute met een bijzondere beroepsbekwaamheid in pelvische revalidatie, perinatale kinesitherapie en hormonale gezondheid.',
    eyebrow: 'Over Kim',
    title: 'Nieuwsgierig naar het lichaam en naar het verhaal erachter',
    intro: [
      'Als bekkenbodemtherapeute ben ik voortdurend nieuwsgierig naar hoe het lichaam werkt, verandert en zich aanpast.',
      'Mijn interesse in pelvic health is doorheen de jaren steeds groter geworden. Niet alleen omdat de bekkenbodem een fascinerend stukje anatomie is, maar vooral omdat klachten in het bekken zo’n grote invloed kunnen hebben op hoe iemand zich voelt, beweegt en leeft. Ik vind het belangrijk dat daarover gepraat kan worden, zonder schaamte, zonder taboes en zonder het gevoel dat je lichaam je in de steek laat.',
      'Door mijn opleidingen en ervaring specialiseerde ik me in pelvische revalidatie, perinatale kinesitherapie, manuele therapie, [women’s health](pelvicWomen), [men’s pelvic health](pelvicMen) en hormonale gezondheid. Tegelijk werd mijn kijk breder. Ik kijk niet alleen naar een spier of gewricht, maar naar de persoon die voor mij zit: hoe beweeg je, hoe belast en herstel je, wat verandert er in je leven en wat vertelt je lichaam? Dat zijn vaak belangrijkere vragen dan alleen waar het pijn doet.',
    ],
    approachTitle: 'Mijn manier van werken',
    approachText: [
      'Ik hou van duidelijke uitleg, praktische handvatten en samen zoeken naar wat werkt. Ik wil dat je na een consult niet alleen naar huis gaat met oefeningen, maar ook met meer inzicht en vertrouwen in je eigen lichaam.',
      'Het uiteindelijke doel is niet dat je afhankelijk blijft van therapie, maar dat je opnieuw weet wat je lichaam nodig heeft en hoe je daar zelf mee aan de slag kunt.',
    ],
    educationTitle: 'Opleidingen en expertise',
    educationIntro:
      'Een beknopte selectie toont de basisopleiding, erkende bijzondere beroepsbekwaamheid en vervolgopleidingen die rechtstreeks aansluiten bij het huidige aanbod.',
    education: [
      'Master in de revalidatiewetenschappen en kinesitherapie, optie pediatrische revalidatie — KU Leuven, 2007',
      'Manuele therapie — VMTV, 2011',
      'Bijzondere beroepsbekwaamheid in de pelvische reëducatie en perinatale kinesitherapie — interuniversitaire opleiding, 2017',
      'Dry Needling Pelvic Floor — Gahl, De Berekuyl, 2021',
      'Postgraduaat Lifestylecoaching en kinesitherapie, 2022',
      'Pelvic Organ Prolapse Program, pessariumtherapie — dr. N’Dongo Abdallahi, BICAP, 2022',
      'The Athletic Pelvis — Bill Taylor, 2023',
      'Postgraduaat Body in Balance, Muscle Chains — FICO, 2024-2025',
      'Biofeedback and Ultrasound in Pelvic Health — Montse Rejano, 2025',
      'Women in Balance: expert in cyclus en menopauze — SmartEducation, 2026',
    ],
  },
  pelvicHome: {
    metaTitle: 'Pelvic health Heers | The Happy Floor',
    metaDescription:
      'Begeleiding bij bekkenbodemklachten voor vrouwen, mannen en kinderen: urineverlies, pijn, verzakking en meer. Praktijk in Heers, regio Sint-Truiden.',
    eyebrow: 'Pelvic health',
    title: 'Klachten in het bekken verdienen aandacht',
    intro:
      'Bekkenbodemklachten komen vaak voor, maar kunnen heel persoonlijk en moeilijk bespreekbaar zijn. Je hoeft niet precies te weten welke spier of structuur het probleem veroorzaakt. We beginnen bij wat jij ervaart en wat je opnieuw wilt kunnen.',
    audiencesTitle: 'Voor wie',
    audiences: [
      {
        title: 'Vrouwen',
        description: 'Urineverlies, verzakking, pijn, endometriose, PCOS, cyclus- en vruchtbaarheidsklachten, zwangerschap en postpartum.',
        href: ROUTES.pelvicWomen.nl,
      },
      {
        title: 'Mannen',
        description: 'Klachten voor of na prostaatbehandeling, urineverlies, bekkenpijn, plasproblemen en seksuele klachten.',
        href: ROUTES.pelvicMen.nl,
      },
      {
        title: 'Kinderen',
        description: 'Bedplassen, urine- of stoelgangsverlies, constipatie, ophoudgedrag en moeilijk ontspannen bij toiletbezoek.',
        href: ROUTES.pelvicChildren.nl,
      },
    ],
    expectTitle: 'Wat kun je verwachten',
    expectText: [
      'Tijdens [de intake](practical) brengen we je klachten, gewoonten, belasting en doelen in kaart. Onderzoek gebeurt altijd met uitleg en toestemming. Afhankelijk van je hulpvraag kunnen observatie, functieonderzoek, echografie of andere meet- en feedbackmethoden worden gebruikt.',
      'De behandeling kan bestaan uit educatie, ademhalings- en ontspanningstechnieken, gerichte spiertraining, manuele technieken, gedragsadvies, oefentherapie en een stapsgewijze opbouw naar dagelijkse activiteiten of sport.',
    ],
  },
  pelvicWomen: {
    metaTitle: 'Pelvic health voor vrouwen | The Happy Floor',
    metaDescription:
      'Bekkenbodemklachten bij vrouwen: urineverlies, verzakking, pijn, endometriose, PCOS en klachten rond zwangerschap. Praktijk in Heers, regio Sint-Truiden.',
    eyebrow: 'Pelvic health · Vrouwen',
    title: 'Je klachten zijn niet iets waar je zomaar mee moet leren leven',
    intro:
      'Bekkenbodemklachten kunnen ontstaan of veranderen na een zwangerschap of bevalling, bij [hormonale veranderingen](hormones), na een operatie, tijdens [het sporten](movement) of zonder duidelijke aanleiding. Ze kunnen invloed hebben op bewegen, werken, slapen, seks en zelfvertrouwen.',
    checklistTitle: 'Je kunt onder andere terecht met',
    checklist: [
      'Urineverlies of plotse aandrang',
      'Moeilijk plassen of de blaas niet goed kunnen ledigen',
      'Constipatie, stoelgangsverlies of anorectale pijn',
      'Een zwaar of drukkend gevoel en verzakkingsklachten',
      'Pijn in het bekken, de vulva of vagina',
      'Pijn bij seks of moeite met ontspannen',
      'Endometriose en aanhoudende menstruatie- of bekkenpijn',
      'PCOS en klachten die samenhangen met de cyclus',
      'Cyclusproblemen, onvruchtbaarheid of moeite om zwanger te worden',
      'Klachten tijdens de zwangerschap of na de bevalling',
    ],
    secondaryTitle: 'De juiste balans',
    secondaryText: [
      'Een goede bekkenbodem is niet alleen sterk. De spieren moeten ook kunnen ontspannen, reageren en samenwerken met je ademhaling en de rest van je lichaam. Daarom is ‘meer aanspannen’ lang niet altijd de oplossing.',
      'Samen onderzoeken we wat bij jou meespeelt en bouwen we gericht aan controle, comfort, kracht en vertrouwen.',
    ],
  },
  pelvicMen: {
    metaTitle: 'Pelvic health voor mannen | The Happy Floor',
    metaDescription:
      'Bekkenbodemklachten bij mannen: urineverlies, plasproblemen, bekkenpijn en seksuele klachten, onder meer na een prostaatoperatie. Praktijk in Heers.',
    eyebrow: 'Pelvic health · Mannen',
    title: 'Gerichte begeleiding bij klachten waarover weinig wordt gesproken',
    intro:
      'Ook mannen kunnen bekkenbodemklachten ontwikkelen, bijvoorbeeld na een prostaatoperatie, bij chronische pijn in het bekkengebied, bij plasproblemen of bij seksuele klachten.',
    checklistTitle: 'Je kunt onder andere terecht met',
    checklist: [
      'Urineverlies voor of na een prostaatbehandeling',
      'Sterke aandrang of vaak moeten plassen',
      'Moeilijk starten, persen of onvolledig leegplassen',
      'Chronische bekkenpijn of spanning',
      'Anorectale klachten of constipatie',
      'Seksuele problemen, zoals erectiestoornissen, pijn bij seks of problemen met ejaculatie',
    ],
    secondaryTitle: 'Persoonlijk en discreet',
    secondaryText: [
      'We bespreken rustig wat je ervaart en welke invloed dit heeft op je dagelijkse leven. Onderzoek en behandeling worden stap voor stap uitgelegd en gebeuren alleen met jouw toestemming.',
      'De begeleiding richt zich niet alleen op spierkracht, maar ook op coördinatie, ontspanning, ademhaling, drukregulatie en de opbouw naar dagelijkse activiteiten of sport.',
    ],
  },
  pelvicChildren: {
    metaTitle: 'Pelvic health voor kinderen | The Happy Floor',
    metaDescription:
      'Bedplassen, urineverlies, stoelgangsverlies en constipatie bij kinderen: een aanpak op maat, zonder druk. Praktijk in Heers, regio Sint-Truiden.',
    eyebrow: 'Pelvic health · Kinderen',
    title: 'Leren luisteren naar de signalen van het lichaam',
    intro:
      'Plas- en stoelgangproblemen zijn voor een kind en het gezin vaak belastend. Schaamte, frustratie en strijd rond toiletmomenten kunnen snel ontstaan. Het is belangrijk om te weten dat dit meestal geen kwestie is van onwil.',
    checklistTitle: 'Kinderen kunnen onder andere terecht met',
    checklist: [
      'Bedplassen',
      'Urineverlies overdag',
      'Vaak of heel dringend moeten plassen',
      'Stoelgangsverlies',
      'Constipatie en pijn bij het toiletbezoek',
      'Lang ophouden van plas of stoelgang',
      'Moeite met ontspannen of een verkeerde perstechniek',
    ],
    secondaryTitle: 'Een aanpak op maat van het kind',
    secondaryText: [
      'We maken de werking van blaas, darmen en bekkenbodem begrijpelijk en zoeken samen naar haalbare gewoonten. Waar nodig gebruiken we een plas- of stoelgangdagboek, speelse oefeningen, ademhaling, echografie als visuele feedback en praktische afspraken voor thuis.',
      'Ouders worden betrokken op een manier die ondersteunt zonder extra druk te creëren. Wanneer bredere ontwikkeling, prikkelverwerking of emoties meespelen, kan samenwerking met andere zorgverleners zinvol zijn.',
    ],
  },
  hormones: {
    metaTitle: 'Hormonen en levensfasen | The Happy Floor',
    metaDescription:
      'Begeleiding bij hormonale veranderingen: cyclus, zwangerschap, postpartum, perimenopauze en menopauze. Praktijk in Heers, regio Sint-Truiden.',
    eyebrow: 'Hormonen en levensfasen',
    title: 'Je lichaam verandert en dat mag beter begrepen worden',
    intro:
      'Hormonen beïnvloeden veel meer dan alleen de menstruatiecyclus. Ze kunnen meespelen in energie, slaap, herstel, spierkracht, bindweefsel, botgezondheid, lichaamssamenstelling, stemming, seksualiteit en het functioneren van de bekkenbodem. Van de puberteit, via fertiliteit en de periode rond zwangerschap en bevalling, tot de perimenopauze en menopauze: elke levensfase brengt andere veranderingen en mogelijke klachten mee.',
    helpTitle: 'Waarmee kan ik helpen',
    helpItems: [
      'Veranderingen in je lichaam beter begrijpen',
      '[Bewegen en trainen](movement) aanpassen aan je belastbaarheid',
      'Spierkracht, botbelasting en herstel gericht opbouwen',
      '[Bekkenbodemklachten](pelvic) in hun bredere context bekijken',
      'Praktische leefstijlkeuzes bespreekbaar en haalbaar maken',
      'Gericht doorverwijzen wanneer medische beoordeling nodig is',
    ],
    approachTitle: 'Een brede en haalbare aanpak',
    approachText: [
      'We bekijken welke aanpassingen in beweging, krachttraining, slaap, stressregulatie, herstel en dagelijkse gewoonten jouw lichaam kunnen ondersteunen. Ook voeding en, wanneer passend, zorgvuldig gekozen supplementen kunnen worden besproken als onderdeel van een bredere aanpak.',
    ],
    referralText:
      'Bij aandoeningen zoals [endometriose en PCOS](pelvicWomen), bij uitgesproken cyclusproblemen of wanneer zwanger worden moeilijk lukt, sluit deze begeleiding aan bij medische opvolging. Waar nodig stem ik af met of verwijs ik door naar een huisarts, gynaecoloog, endocrinoloog, fertiliteitsarts of diëtist, zodat alle onderdelen van de begeleiding veilig bij elkaar passen.',
  },
  movement: {
    metaTitle: 'Bewegen en sport | The Happy Floor',
    metaDescription:
      'Terug bewegen en sporten met vertrouwen na urineverlies, drukgevoel, pijn of blessures. Praktijk in Heers, regio Sint-Truiden en Haspengouw.',
    eyebrow: 'Bewegen en sport',
    title: 'Bewegen met vertrouwen in je lichaam',
    intro: [
      'Bewegen is een belangrijk onderdeel van gezondheid en herstel. Toch kan sporten onzeker maken wanneer je last hebt van urineverlies, drukgevoel, pijn, terugkerende blessures of een lichaam dat anders reageert dan vroeger.',
      'Ik help je begrijpen welke factoren meespelen en hoe je beweging opnieuw kunt opbouwen. Daarbij kijken we niet alleen naar [de bekkenbodem](pelvic), maar ook naar ademhaling, romp, heupen, kracht, coördinatie, belastbaarheid en herstel.',
    ],
    helpTitle: 'Mogelijke hulpvragen',
    helpItems: [
      'Klachten bij het lopen, zoals urineverlies, aandrang, drukgevoel of bekkenpijn',
      'Urineverlies of drukgevoel tijdens springen of krachttraining',
      'Terugkeer naar lopen en sport na zwangerschap of bevalling',
      'Bekken-, lies-, adductor- of hamstringklachten',
      'Moeite met drukregulatie tijdens heffen en tillen',
      'Kracht en belastbaarheid opbouwen tijdens [hormonale veranderingen](hormones)',
      'Opnieuw leren bewegen na pijn of een periode van inactiviteit',
    ],
    closingText:
      'Het doel is niet om beweging te vermijden, maar om te zoeken hoe je veilig en duurzaam kunt blijven doen wat belangrijk voor je is.',
  },
  lectures: {
    metaTitle: 'Lezingen en workshops | The Happy Floor',
    metaDescription:
      'Lezingen en workshops over pelvic health, hormonale veranderingen en bewegen, op maat van patiënten, sporters, zorgprofessionals en bedrijven.',
    eyebrow: 'Lezingen en workshops',
    title: 'Kennis die herkenbaar en bruikbaar wordt',
    intro: [
      'Naast mijn werk in de praktijk geef ik lezingen en workshops over pelvic health, vrouwen- en mannengezondheid, hormonale veranderingen en bewegen.',
      'Ik hou ervan om ingewikkelde materie begrijpelijk te maken en wetenschappelijke kennis te vertalen naar iets waar mensen in hun dagelijkse leven of professionele praktijk echt iets mee kunnen. Geen droge opsomming van theorie, maar een helder verhaal met kennis, herkenning en concrete handvatten.',
    ],
    themesTitle: 'Mogelijke thema’s',
    themes: [
      'Menopauze en bewegen',
      'Hormonen en sport',
      'Bekkenbodem en stress',
      'Pelvic health binnen sport en revalidatie',
      'Women’s health',
      'Men’s pelvic health',
      'Bekkenbodem en seksualiteit',
      'Het lichaam tijdens en na de zwangerschap',
    ],
    audienceTitle: 'Voor wie',
    audienceText:
      'Lezingen en workshops kunnen worden aangepast aan patiënten, sporters, zorgprofessionals, verenigingen, bedrijven en andere groepen. Inhoud, duur en niveau worden afgestemd op het publiek en de vraag van de organisator.',
    form: {
      title: 'Vraag informatie of een voorstel aan',
      orgName: 'Naam organisatie',
      contactPerson: 'Contactpersoon',
      audience: 'Doelgroep',
      attendees: 'Verwacht aantal deelnemers',
      theme: 'Gewenst thema',
      preferredDate: 'Voorkeursdatum',
      location: 'Locatie',
      extra: 'Extra toelichting',
      submit: 'Versturen',
      honeypot: 'Laat dit veld leeg',
    },
  },
  practical: {
    metaTitle: 'Praktische info | The Happy Floor',
    metaDescription:
      'Afspraken, tarieven, annulatie en bereikbaarheid bij The Happy Floor by Kim Christiaens in Heers, regio Sint-Truiden.',
    eyebrow: 'Praktische info',
    title: 'Praktische informatie',
    intro:
      'Alles wat je moet weten voor en tussen je afspraken: hoe een eerste consult verloopt, wat een behandeling kost en hoe je me het snelst bereikt.',
    appointmentsTitle: 'Afspraken',
    appointmentsText: [
      'Een eerste intake duurt ongeveer 60 minuten. Zo is er voldoende tijd om je hulpvraag, voorgeschiedenis en doelen te bespreken en, indien passend, het onderzoek te starten.',
      'Vervolgbehandelingen duren 30 minuten en worden afgestemd op je traject.',
    ],
    ratesTitle: 'Tarieven',
    rates: [
      { label: 'Eerste intake', duration: 'ongeveer 60 minuten', price: '€ 92 tot € 100' },
      { label: 'Vervolgbehandeling', duration: '30 minuten', price: '€ 46' },
    ],
    prescriptionTitle: 'Voorschrift en terugbetaling',
    prescriptionText: [
      'Voor terugbetaling door je ziekenfonds heb je een voorschrift van je arts nodig.',
      'Ik ben gedeconventioneerd: mijn tarieven zijn niet gebonden aan de officiële RIZIV-tarieven. Je krijgt wel een deel van de kosten terugbetaald via je ziekenfonds. Hoeveel dat is, hangt af van je statuut.',
    ],
    paymentTitle: 'Betalen',
    paymentText: 'Je betaalt per sessie, via Bancontact of Payconiq.',
    cancelTitle: 'Annuleren',
    cancelText:
      'Kun je niet aanwezig zijn? Verwittig dan zo snel mogelijk. Afspraken die minder dan 24 uur vooraf worden geannuleerd, kunnen worden aangerekend, behalve bij overmacht.',
    reachTitle: 'Bereikbaarheid',
    reachText:
      'Voor een afspraak of vraag ontvang ik het liefst een e-mail of een berichtje. Tijdens behandelingen kan ik de telefoon niet opnemen en voicemail beluisteren is voor mij minder praktisch. Via een geschreven bericht kan ik sneller en gerichter antwoorden. Berichten worden doorgaans binnen drie werkdagen beantwoord.',
    ctaLabel: 'Vraag een afspraak aan via e-mail of bericht',
  },
  contact: {
    metaTitle: 'Contact | The Happy Floor',
    metaDescription:
      'Maak een afspraak bij The Happy Floor by Kim Christiaens, met praktijken in Heers en Sint-Truiden. Stuur een e-mail of een bericht.',
    eyebrow: 'Contact',
    title: 'Je hoeft niet eerst alles zelf uit te zoeken',
    intro:
      'Heb je een vraag en weet je niet goed waar je moet beginnen? Vertel kort waar je tegenaan loopt en wat je graag opnieuw zou willen kunnen. Van daaruit bekijken we welke begeleiding passend is.',
    detailsTitle: 'Gegevens',
    messageCta: 'Stuur een bericht',
    mapTitle: 'Route naar de praktijk',
    locationsTitle: 'Onze praktijklocaties',
    mainLocation: 'hoofdpraktijk',
    locationRoute: 'Route plannen',
    mapLabel: 'Kaart met de praktijklocaties in Heers en Sint-Truiden',
    formNote: 'Voorkeur voor geschreven contact, gelieve geen voicemail achter te laten.',
    formTitle: 'Stuur een bericht',
    form: {
      name: 'Naam',
      email: 'E-mailadres',
      phone: 'Telefoonnummer',
      phoneOptional: 'optioneel',
      phoneHint: 'Gebruik alleen cijfers en eventueel een + vooraan (minstens 8 cijfers)',
      subject: 'Onderwerp',
      preferredContactLabel: 'Voorkeursmanier van contact',
      preferredContactEmail: 'E-mail',
      preferredContactMessage: 'Bericht',
      preferredContactPhone: 'Telefoon',
      message: 'Bericht',
      consent: 'Ik ga akkoord dat mijn gegevens gebruikt worden om mijn vraag te beantwoorden.',
      privacyLink: 'Lees het privacybeleid',
      submit: 'Versturen',
      honeypot: 'Laat dit veld leeg',
    },
    practiceNoteTitle: 'Praktijk in het groen',
    practiceNoteText:
      'De praktijk ligt in een rustige, landelijke omgeving in Heers.',
  },
  photos: {
    kimStairs: 'Kim Christiaens zit op de trap in haar praktijk, met een bekkenmodel in de handen',
    consultModel: 'Kim legt met een bekkenmodel de werking van de bekkenbodem uit tijdens een gesprek in de praktijk',
    ultrasound: 'Kim wijst een echobeeld aan op het scherm tijdens een echografie van de onderbuik',
    resistanceBand: 'Kim doet een oefening voor met een elastische weerstandsband',
    guidingMovement: 'Kim begeleidt een beweging met haar hand op de heup van een patiënt',
    pelvisModel: 'Kim toont een anatomisch bekkenmodel met de spieren van de bekkenbodem',
    practiceView: 'Uitzicht vanuit de praktijk in Heers op de velden van Haspengouw',
    toiletPosture: 'Kim toont op het toilet de zithouding met de voeten op een opstapje',
    kettlebell: 'Kim Christiaens houdt in haar praktijk een kettlebell met gestrekte arm boven haar hoofd',
    treatmentTable: 'Kim Christiaens zit lachend op de behandeltafel in haar praktijk, met anatomische platen van het bekken aan de muur',
  },
  thankyou: {
    metaTitle: 'Bericht verzonden | The Happy Floor',
    metaDescription: 'Bedankt voor je bericht. Ik neem zo snel mogelijk contact met je op.',
    title: 'Bedankt voor je bericht!',
    text: 'Ik heb je bericht ontvangen en neem zo snel mogelijk contact met je op.',
  },
  privacy: {
    metaTitle: 'Privacybeleid | The Happy Floor',
    metaDescription: 'Hoe The Happy Floor by Kim Christiaens omgaat met je gegevens via het contactformulier en websitestatistieken.',
    title: 'Privacybeleid',
    intro:
      'Deze pagina legt uit welke gegevens deze website verzamelt, waarvoor ze gebruikt worden en hoe je ze kan laten aanpassen of verwijderen.',
    updated: 'Laatst bijgewerkt: september 2026',
    sections: [
      {
        title: 'Verantwoordelijke',
        text: [
          `Deze website wordt beheerd door ${SITE.legalName}, de praktijk van Kim Christiaens, kinesitherapeute, ${SITE.address.full} (verwerkingsverantwoordelijke in de zin van de AVG/GDPR). Voor vragen over je gegevens kan je terecht op ${SITE.email}.`,
        ],
      },
      {
        title: 'Contactformulier',
        text: [
          'Wanneer je een contactformulier of aanvraagformulier invult, worden de gegevens die je zelf invult enkel gebruikt om je vraag te beantwoorden, een afspraak te bevestigen of een aanvraag voor een lezing of workshop te behandelen. Dit gebeurt op basis van jouw toestemming bij het versturen van het formulier en, waar van toepassing, om stappen te zetten voorafgaand aan een behandelingsovereenkomst (art. 6.1.a en 6.1.b AVG).',
          'Deze gegevens worden niet gebruikt voor marketing en niet doorgegeven aan derden, buiten de hierna vermelde verwerkers. Ze worden bewaard tot maximaal 12 maanden na de laatste contactname, tenzij er een afspraak of behandelrelatie uit voortvloeit. In dat geval gelden de wettelijke bewaartermijnen voor patiëntendossiers.',
        ],
      },
      {
        title: 'Websitestatistieken',
        text: [
          'Deze website gebruikt Netlify Analytics om een algemeen beeld te krijgen van het aantal bezoekers en de bezochte pagina’s, op basis van ons gerechtvaardigd belang om de website te verbeteren (art. 6.1.f AVG). Deze statistieken worden verzameld op basis van serverlogs, niet via cookies of trackingscripts, en laten geen individuele bezoekers herkennen.',
          'Er worden geen advertentie- of trackingcookies van derden gebruikt, en er verschijnt daarom geen cookiebanner op deze website.',
        ],
      },
      {
        title: 'Verwerkers en externe diensten',
        text: [
          'Deze website wordt gehost bij Netlify, Inc. (Verenigde Staten), dat ook het contactformulier en de websitestatistieken verwerkt. Voor eventuele doorgifte van gegevens buiten de EER voorziet Netlify passende waarborgen (standaardcontractbepalingen / EU-U.S. Data Privacy Framework).',
          'De routekaart op de contactpagina wordt ingeladen via OpenStreetMap. Bij het bekijken van deze kaart kan je toestel een verbinding maken met de servers van de OpenStreetMap Foundation; wij delen hierbij zelf geen persoonsgegevens.',
        ],
      },
      {
        title: 'Jouw rechten',
        text: [
          'Je hebt steeds het recht op inzage, verbetering, verwijdering en beperking van je gegevens, het recht om je toestemming in te trekken en het recht op overdraagbaarheid van je gegevens. Stuur hiervoor een e-mail naar info@kimchristiaens.be.',
          'Je hebt ook het recht om een klacht in te dienen bij de Belgische Gegevensbeschermingsautoriteit (GBA), Drukpersstraat 35, 1000 Brussel, via contact@apd-gba.be of www.gegevensbeschermingsautoriteit.be.',
        ],
      },
      {
        title: 'Wijzigingen',
        text: [
          'Dit privacybeleid kan van tijd tot tijd aangepast worden. De datum bovenaan deze pagina geeft aan wanneer de laatste wijziging gebeurde.',
        ],
      },
    ],
  },
  legal: {
    metaTitle: 'Wettelijke vermeldingen | The Happy Floor',
    metaDescription: 'Wettelijke identificatiegegevens van The Happy Floor VOF, de praktijk van Kim Christiaens, conform het Wetboek van Economisch Recht.',
    title: 'Wettelijke vermeldingen',
    intro:
      'Conform het Belgische Wetboek van Economisch Recht (Boek XII) vind je hieronder de wettelijke identificatiegegevens van deze praktijk en website.',
    sections: [
      {
        title: 'Identificatie',
        text: [
          `${SITE.legalName}, praktijk van Kim Christiaens, kinesitherapeute, met praktijkadres ${SITE.address.full}.`,
          `Telefoon: ${SITE.phone}. E-mail: ${SITE.email}.`,
          `Ondernemingsnummer (KBO): ${SITE.companyNumber || 'wordt aangevuld'}.`,
          `Merknaam: ${SITE.brandFull}.`,
        ],
      },
      {
        title: 'Beroepsinformatie',
        text: [
          ...(SITE.rizivNumber ? [`RIZIV-nummer: ${SITE.rizivNumber}.`] : []),
          'Beroepstitel "kinesitherapeut" behaald in België en erkend door de FOD Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu.',
          'Op de uitoefening van dit beroep is de deontologische code van de Federale Raad voor Kinesitherapeuten van toepassing. Deze code kan geraadpleegd worden via www.health.belgium.be.',
        ],
      },
      {
        title: 'Hosting',
        text: ['Deze website wordt gehost door Netlify, Inc., 44 Montgomery Street, Suite 300, San Francisco, CA 94104, Verenigde Staten.'],
      },
      {
        title: 'Aansprakelijkheid',
        text: [
          `De inhoud van deze website is met zorg samengesteld, maar heeft een informatief karakter en vervangt geen medisch advies of onderzoek. ${SITE.legalName} is niet aansprakelijk voor eventuele onjuistheden of voor schade die zou voortvloeien uit het gebruik van deze website.`,
        ],
      },
      {
        title: 'Intellectuele eigendom',
        text: [
          'De teksten, afbeeldingen en het logo op deze website zijn beschermd door het auteursrecht en mogen niet worden overgenomen zonder voorafgaande schriftelijke toestemming.',
        ],
      },
      {
        title: 'Toepasselijk recht',
        text: [
          'Op deze website en de diensten van deze praktijk is het Belgische recht van toepassing. Bij geschillen zijn de rechtbanken van het gerechtelijk arrondissement Limburg bevoegd.',
        ],
      },
    ],
  },
  notFound: {
    title: 'Pagina niet gevonden',
    text: 'De pagina die je zoekt bestaat niet (meer). Ga terug naar de homepagina.',
  },
};
