// Swedish course content
const DATA = {
  terms: [
    {
      id: 0,
      root: 0,
      term: "Hypotesen om neural effektivitet",
      definition:
        "Hypotesen att högre kognitiv förmåga i vissa uppgifter kan hänga ihop med effektivare användning av hjärnans resurser. Sambandet kan variera med uppgiftens svårighet.",
      p: 2,
    },
    {
      id: 1,
      root: 1,
      term: "Hjärnbarken (cortex)",
      definition:
        "Storhjärnans yttre lager, som huvudsakligen består av nervcellskroppar och är viktigt för tänkande och minne. Olika områden har olika funktioner.",
      p: 2,
    },
    {
      id: 2,
      root: 2,
      term: "Hjärnstammen",
      definition:
        "Struktur som bland annat reglerar hjärtfrekvens och vakenhet och förmedlar information i nervsystemet.",
      p: 2,
    },
    {
      id: 3,
      root: 3,
      term: "Insula (öbarken)",
      definition:
        "Område i hjärnbarken som bland annat deltar i bearbetningen av äckel.",
      p: 1,
    },
    {
      id: 4,
      root: 4,
      term: "Hjärnforskningsmetod",
      definition:
        "Metod för att undersöka hjärnans struktur eller funktion, till exempel fMRI.",
      p: 0,
    },
    {
      id: 5,
      root: 5,
      term: "Retikulära aktiveringssystemet (RAS)",
      definition:
        "Nätverk främst i hjärnstammen som reglerar hjärnbarkens vakenhetsgrad.",
      p: 2,
    },
    {
      id: 6,
      root: 6,
      term: "Altruistisk",
      definition: "Osjälvisk, beredd att hjälpa andra utan egen vinning.",
      p: 0,
    },
    {
      id: 7,
      root: 7,
      term: "Alzheimers sjukdom",
      definition:
        "Fortskridande neurodegenerativ sjukdom som bland annat försämrar det episodiska minnet.",
      p: 2,
    },
    {
      id: 8,
      root: 8,
      term: "Yrkesidentitet",
      definition: "Den del av identiteten som rör utbildning och yrke.",
      p: 2,
    },
    {
      id: 9,
      root: 9,
      term: "Analytiskt tänkande",
      definition:
        "Medvetet, systematiskt och logiskt tänkande där information analyseras och struktureras.",
      p: 2,
    },
    {
      id: 10,
      root: 10,
      term: "Låt-gå-ledarskap",
      definition:
        "Ledarskapsstil där ledaren överlåter uppgifterna till gruppen och själv står vid sidan av arbetet.",
      p: 0,
    },
    {
      id: 11,
      root: 11,
      term: "Värde",
      definition: "Föreställning om vad som är viktigt och eftersträvansvärt.",
      p: 0,
    },
    {
      id: 12,
      root: 12,
      term: "Attityd",
      definition:
        "Positivt eller negativt förhållningssätt till ett socialt betydelsefullt objekt.",
      p: 1,
    },
    {
      id: 13,
      root: 13,
      term: "Attribution",
      definition:
        "Tolkning av orsakerna till det egna eller någon annans handlande.",
      p: 0,
    },
    {
      id: 14,
      root: 14,
      term: "Autism",
      definition:
        "Neuropsykiatrisk funktionsvariation som bland annat kan påverka social kommunikation och samspel.",
      p: 1,
    },
    {
      id: 15,
      root: 15,
      term: "Auktoritär ledarstil",
      definition:
        "Ledaren bestämmer över gruppmedlemmarna och placerar sig ovanför dem.",
      p: 0,
    },
    {
      id: 16,
      root: 16,
      term: "Öppenhet för erfarenheter",
      definition:
        "Ett av de fem stora personlighetsdragen; förknippat med nyfikenhet, kreativitet och fantasi.",
      p: 0,
    },
    {
      id: 17,
      root: 17,
      term: "Albert Bandura",
      definition:
        "Forskare som utvecklade den sociokognitiva teorin och begreppet självförmåga.",
      p: 1,
    },
    {
      id: 18,
      root: 18,
      term: "BAS",
      definition:
        "Det beteendeaktiverande systemet, som främjar närmande och sökande efter belöningar.",
      p: 0,
    },
    {
      id: 19,
      root: 234,
      term: "Big Five-modellen",
      definition:
        "Modell med fem breda drag: extraversion, neuroticism, samvetsgrannhet, vänlighet och öppenhet för erfarenheter.",
      p: 0,
    },
    {
      id: 20,
      root: 20,
      term: "BIS",
      definition:
        "I den reviderade teorin om förstärkningskänslighet hjälper det beteendehämmande systemet till att hantera målkonflikter, till exempel när något både lockar och upplevs hotfullt.",
      p: 0,
    },
    {
      id: 21,
      root: 21,
      term: "Raymond Cattell",
      definition:
        "Forskare som utvecklade en modell med 16 personlighetsfaktorer.",
      p: 1,
    },
    {
      id: 22,
      root: 22,
      term: "Stella Chess",
      definition:
        "Forskare som tillsammans med Alexander Thomas beskrev tre temperamentstyper och mellanformer hos små barn.",
      p: 0,
    },
    {
      id: 23,
      root: 23,
      term: "Demokratisk ledarstil",
      definition:
        "Ledaren diskuterar med gruppen och låter medlemmarna delta i besluten.",
      p: 0,
    },
    {
      id: 24,
      root: 24,
      term: "Divergent tänkande",
      definition:
        "Kreativt tänkande som ger många möjliga lösningar på samma uppgift.",
      p: 2,
    },
    {
      id: 25,
      root: 25,
      term: "Dynamisk",
      definition: "Ständigt pågående och föränderlig.",
      p: 0,
    },
    {
      id: 26,
      root: 26,
      term: "Betingning",
      definition:
        "Inlärning genom kopplingar mellan stimuli (klassisk betingning) eller genom beteendets konsekvenser (operant betingning).",
      p: 2,
    },
    {
      id: 27,
      root: 27,
      term: "Icke-medveten",
      definition:
        "Något som inte är direkt tillgängligt för medveten bearbetning.",
      p: 2,
    },
    {
      id: 28,
      root: 28,
      term: "Expert",
      definition:
        "Person vars kunskaper och färdigheter inom ett område utvecklats till en hög nivå genom långvarig övning.",
      p: 2,
    },
    {
      id: 29,
      root: 224,
      term: "Extraversion",
      definition:
        "Ett av de fem stora personlighetsdragen, förknippat med socialitet och aktivitet.",
      p: 0,
    },
    {
      id: 30,
      root: 30,
      term: "Episodiskt minne",
      definition: "Långtidsminne för händelser i det egna livet.",
      p: 2,
    },
    {
      id: 31,
      root: 31,
      term: "Emotion",
      definition: "Känsla eller känsloreaktion.",
      p: 2,
    },
    {
      id: 32,
      root: 130,
      term: "Emotionell instabilitet",
      definition:
        "Ett av de fem stora personlighetsdragen; benägenhet till oro och negativa känslor. Motsatsen är emotionell stabilitet.",
      p: 0,
    },
    {
      id: 33,
      root: 33,
      term: "Empati",
      definition:
        "Förmåga att förstå och leva sig in i en annan människas perspektiv och känslor.",
      p: 0,
    },
    {
      id: 34,
      root: 34,
      term: "Empirisk",
      definition: "Undersökt genom observationer eller mätningar.",
      p: 2,
    },
    {
      id: 35,
      root: 35,
      term: "Fördom",
      definition: "Negativ attityd till en grupp eller dess medlemmar.",
      p: 0,
    },
    {
      id: 36,
      root: 36,
      term: "Första intryck",
      definition: "Ett preliminärt schema om en person man just har träffat.",
      p: 0,
    },
    {
      id: 37,
      root: 37,
      term: "Tvåäggstvillingar",
      definition:
        "Syskon som utvecklats från två olika befruktade ägg och i genomsnitt delar hälften av sina varierande arvsanlag.",
      p: 0,
    },
    {
      id: 38,
      root: 38,
      term: "Osäkerhetsundvikande",
      definition:
        "Dimension i Hofstedes modell som beskriver i vilken grad människor upplever osäkra eller otydliga situationer som obehagliga och föredrar förutsägbarhet.",
      p: 1,
    },
    {
      id: 39,
      root: 39,
      term: "Hämmat temperament",
      definition:
        "Medfödd benägenhet att reagera försiktigt eller ängsligt på nya människor och situationer.",
      p: 0,
    },
    {
      id: 40,
      root: 40,
      term: "Evokativt samspel",
      definition:
        "Personens egenskaper framkallar vissa reaktioner hos andra människor.",
      p: 0,
    },
    {
      id: 41,
      root: 41,
      term: "Faktor",
      definition:
        "En underliggande variabel som förenar flera enskilda egenskaper.",
      p: 0,
    },
    {
      id: 42,
      root: 42,
      term: "Faktoranalys",
      definition:
        "Statistisk metod som utifrån samband identifierar gemensamma underliggande faktorer.",
      p: 0,
    },
    {
      id: 43,
      root: 43,
      term: "Leon Festinger",
      definition: "Socialpsykolog som utvecklade teorin om kognitiv dissonans.",
      p: 1,
    },
    {
      id: 44,
      root: 44,
      term: "fMRI",
      definition:
        "Funktionell magnetresonanstomografi; metod som indirekt mäter hjärnaktivitet via förändringar i blodets syresättning.",
      p: 1,
    },
    {
      id: 45,
      root: 45,
      term: "Fysiologisk mätning",
      definition:
        "Datainsamling genom kroppsliga mått, till exempel puls eller hjärnans elektriska aktivitet med EEG.",
      p: 0,
    },
    {
      id: 46,
      root: 46,
      term: "G-faktorn",
      definition:
        "Allmän intelligens, en gemensam faktor bakom prestationer i olika kognitiva uppgifter.",
      p: 1,
    },
    {
      id: 47,
      root: 47,
      term: "Intervju",
      definition: "Datainsamlingsmetod där deltagaren får besvara frågor.",
      p: 0,
    },
    {
      id: 48,
      root: 48,
      term: "Perceptionscykeln",
      definition:
        "Scheman styr informationssökning och perception; nya iakttagelser kan i sin tur förändra schemat.",
      p: 2,
    },
    {
      id: 49,
      root: 49,
      term: "Personlig identitet",
      definition: "De egenskaper som gör individen unik.",
      p: 0,
    },
    {
      id: 50,
      root: 50,
      term: "Heteronormativitet",
      definition:
        "Antagandet att heterosexualitet är normen och att andra sexuella läggningar avviker från den.",
      p: 2,
    },
    {
      id: 51,
      root: 51,
      term: "Heuristik",
      definition: "Tumregel som förenklar beslutsfattande.",
      p: 1,
    },
    {
      id: 52,
      root: 52,
      term: "Geert Hofstede",
      definition:
        "Socialpsykolog som utvecklade teorin om kulturella dimensioner.",
      p: 2,
    },
    {
      id: 53,
      root: 53,
      term: "Hypotes",
      definition:
        "Prövbar förutsägelse om undersökningens resultat, härledd ur teori eller tidigare kunskap.",
      p: 1,
    },
    {
      id: 54,
      root: 54,
      term: "Välvilja",
      definition:
        "Värde som betonar välbefinnandet hos människor man ofta har personlig kontakt med.",
      p: 2,
    },
    {
      id: 55,
      root: 55,
      term: "Identitet",
      definition:
        "Sammanhängande uppfattning om vem man är, sina egenskaper, sin plats i samhället och sina mål.",
      p: 0,
    },
    {
      id: 56,
      root: 56,
      term: "Enäggstvillingar",
      definition:
        "Syskon som utvecklas från samma befruktade ägg och har i stort sett samma arvsmassa.",
      p: 0,
    },
    {
      id: 57,
      root: 57,
      term: "Klimatpsykologi",
      definition:
        "Forskningsområde om psykologiska aspekter av klimatkrisen, kommunikation, förändring och motståndskraft.",
      p: 1,
    },
    {
      id: 58,
      root: 58,
      term: "Implicit",
      definition:
        "Underförstådd eller indirekt, ofta utan medveten bearbetning.",
      p: 0,
    },
    {
      id: 59,
      root: 59,
      term: "Individualistisk kultur",
      definition:
        "Kultur som betonar individens självständighet och valfrihet.",
      p: 1,
    },
    {
      id: 60,
      root: 60,
      term: "Intimgrupp",
      definition:
        "Nära och långvarig grupp med mycket samspel och gemensamma mål, till exempel en familj.",
      p: 0,
    },
    {
      id: 61,
      root: 178,
      term: "Introversion",
      definition:
        "Den lägre änden av extraversionsdimensionen, ofta förknippad med reserverat beteende.",
      p: 0,
    },
    {
      id: 62,
      root: 62,
      term: "Intuitivt tänkande",
      definition:
        "Till stor del icke-medvetet tänkande där lösningar kan kännas riktiga utan att vara lätta att motivera.",
      p: 2,
    },
    {
      id: 63,
      root: 63,
      term: "Egenvärde",
      definition:
        "Värde som är viktigt i sig och inte bara som medel för något annat.",
      p: 2,
    },
    {
      id: 64,
      root: 64,
      term: "Självbestämmande",
      definition:
        "Värde som betonar självständigt tänkande, frihet, nyfikenhet och kreativitet.",
      p: 2,
    },
    {
      id: 65,
      root: 65,
      term: "Självkänsla",
      definition:
        "Hur individen värderar sig själv och sina egenskaper och förmågor.",
      p: 2,
    },
    {
      id: 66,
      root: 66,
      term: "Självöverskridande – självförstärkning",
      definition:
        "Dimension i Schwartz värdemodell som ställer exempelvis universalism mot makt och prestation.",
      p: 2,
    },
    {
      id: 67,
      root: 67,
      term: "Självuppfyllande profetia",
      definition:
        "Förväntningar påverkar beteendet så att de kan bli verklighet.",
      p: 1,
    },
    {
      id: 68,
      root: 68,
      term: "Ledarskap",
      definition:
        "Process där en person påverkar andra så att gruppen rör sig mot sina mål.",
      p: 0,
    },
    {
      id: 69,
      root: 69,
      term: "Folkmassa",
      definition:
        "Lös sammanslutning av människor; en av de fyra gruppformerna.",
      p: 0,
    },
    {
      id: 70,
      root: 70,
      term: "Kollektivt beteende",
      definition:
        "Hur människor i en lös sammanslutning beter sig tillsammans.",
      p: 0,
    },
    {
      id: 71,
      root: 71,
      term: "Masshändelse",
      definition:
        "Relativt oplanerad och kortvarig gemensam aktivitet, till exempel en karneval, panik eller ett upplopp.",
      p: 0,
    },
    {
      id: 72,
      root: 72,
      term: "Flytande intelligens",
      definition: "Förmåga att snabbt och effektivt lösa nya problem.",
      p: 1,
    },
    {
      id: 73,
      root: 73,
      term: "Jerome Kagan",
      definition:
        "Forskare som beskrev hämmade och ohämmade temperament samt mellanformer.",
      p: 0,
    },
    {
      id: 74,
      root: 74,
      term: "Tvåpersonsneurovetenskap",
      definition:
        "Neurovetenskap som studerar två personer i samspel, i stället för bara en person.",
      p: 0,
    },
    {
      id: 75,
      root: 75,
      term: "Tvillingstudie",
      definition:
        "Jämför enäggs- och tvåäggstvillingar för att undersöka genetiska bidrag till variation i en egenskap.",
      p: 0,
    },
    {
      id: 76,
      root: 76,
      term: "Karneval",
      definition:
        "Masshändelse som präglas av glädje, till exempel ett festtåg.",
      p: 0,
    },
    {
      id: 77,
      root: 161,
      term: "Ansiktsblindhet",
      definition: "Svårighet att känna igen ansikten.",
      p: 1,
    },
    {
      id: 78,
      root: 78,
      term: "Utvecklingspsykologi",
      definition:
        "Psykologins område som undersöker människans utveckling under hela livet.",
      p: 2,
    },
    {
      id: 79,
      root: 79,
      term: "Hållbar utveckling",
      definition:
        "Utveckling som tillgodoser dagens behov utan att försämra kommande generationers möjligheter att tillgodose sina behov.",
      p: 1,
    },
    {
      id: 80,
      root: 80,
      term: "Kristalliserad intelligens",
      definition:
        "Ackumulerade kunskaper och erfarenheter samt förmågan att använda dem.",
      p: 1,
    },
    {
      id: 81,
      root: 81,
      term: "Klinisk psykologi",
      definition:
        "Område som undersöker psykisk hälsa och ohälsa och tillämpar kunskapen i bedömning och behandling.",
      p: 1,
    },
    {
      id: 82,
      root: 82,
      term: "Kognitiv",
      definition:
        "Som gäller informationsbearbetning, exempelvis uppmärksamhet, perception, tänkande, språk och minne.",
      p: 2,
    },
    {
      id: 83,
      root: 83,
      term: "Kognitiv psykologi",
      definition:
        "Psykologins område som undersöker människans informationsbearbetning.",
      p: 2,
    },
    {
      id: 84,
      root: 84,
      term: "Teorin om kognitiv dissonans",
      definition:
        "Individen försöker minska obehagliga motsägelser mellan tankar, attityder och beteenden genom att förändra något av dem.",
      p: 1,
    },
    {
      id: 85,
      root: 85,
      term: "Gruppsammanhållning (kohesion)",
      definition: "Kraften som binder gruppmedlemmarna till varandra.",
      p: 0,
    },
    {
      id: 86,
      root: 86,
      term: "Erfarenhetsurvalsmetoden (ESM)",
      definition:
        "Datainsamling där deltagarna flera gånger om dagen rapporterar vad de gör eller upplever just då.",
      p: 1,
    },
    {
      id: 87,
      root: 87,
      term: "Kollektivt medvetande",
      definition:
        "Metafor för en grupp vars medlemmar samarbetar sömlöst, som ett enda sinne.",
      p: 1,
    },
    {
      id: 88,
      root: 88,
      term: "Kollektiv intelligens",
      definition:
        "Intellektuell förmåga på gruppnivå, exempelvis gruppens gemensamma kunskap.",
      p: 0,
    },
    {
      id: 89,
      root: 89,
      term: "Kollektivistisk kultur",
      definition:
        "Kultur som betonar gemenskap, anpassning till gruppen och gruppens mål.",
      p: 1,
    },
    {
      id: 90,
      root: 91,
      term: "Konformt beteende",
      definition:
        "Anpassning av attityder eller beteende till gruppens förväntningar.",
      p: 0,
    },
    {
      id: 91,
      root: 91,
      term: "Konformitet",
      definition:
        "Anpassning av attityder eller beteende till gruppens förväntningar.",
      p: 0,
    },
    {
      id: 92,
      root: 92,
      term: "Kontakthypotesen",
      definition:
        "Tanken att positiva möten mellan grupper under gynnsamma villkor kan förbättra relationerna.",
      p: 1,
    },
    {
      id: 93,
      root: 93,
      term: "Konvergent tänkande",
      definition:
        "Tänkande som söker en rätt eller bäst lämpad lösning bland alternativen.",
      p: 2,
    },
    {
      id: 94,
      root: 94,
      term: "Accentueringsprincipen",
      definition:
        "Tendens att överdriva likheter inom kategorier och skillnader mellan kategorier.",
      p: 0,
    },
    {
      id: 95,
      root: 95,
      term: "Korrelation",
      definition:
        "Statistiskt samband mellan variabler. Pearsons korrelationskoefficient mäter styrkan och riktningen i ett linjärt samband och ligger mellan −1 och +1.",
      p: 2,
    },
    {
      id: 96,
      root: 96,
      term: "Korrelera",
      definition: "Att ha ett statistiskt samband med något annat.",
      p: 2,
    },
    {
      id: 97,
      root: 97,
      term: "Kritiskt tänkande",
      definition:
        "Att granska påståendens grunder och väga olika alternativ sakligt.",
      p: 1,
    },
    {
      id: 98,
      root: 98,
      term: "Interkulturell psykologi",
      definition:
        "Tvärvetenskapligt område som studerar kulturens betydelse för människors handlande.",
      p: 2,
    },
    {
      id: 99,
      root: 98,
      term: "Kulturpsykologi",
      definition:
        "Tvärvetenskapligt område som studerar kulturens betydelse för människors handlande.",
      p: 1,
    },
    {
      id: 100,
      root: 100,
      term: "Teorin om kulturella dimensioner",
      definition:
        "Hofstedes teori om kulturers variation i exempelvis maktdistans och osäkerhetsundvikande.",
      p: 1,
    },
    {
      id: 101,
      root: 101,
      term: "Deskriptiv forskning",
      definition:
        "Forskningsansats som beskriver ett fenomen, hur det yttrar sig eller hur vanligt det är.",
      p: 2,
    },
    {
      id: 102,
      root: 102,
      term: "Frågeformulär",
      definition:
        "Datainsamlingsmetod där deltagaren rapporterar exempelvis egna egenskaper.",
      p: 0,
    },
    {
      id: 103,
      root: 103,
      term: "Kompetens",
      definition: "Inlärd färdighet eller förmåga.",
      p: 2,
    },
    {
      id: 104,
      root: 104,
      term: "Beteendegenetik",
      definition: "Vetenskap som undersöker beteendets genetiska bakgrund.",
      p: 0,
    },
    {
      id: 105,
      root: 105,
      term: "Begåvning",
      definition:
        "Potential att utveckla särskilt god förmåga inom ett område.",
      p: 1,
    },
    {
      id: 106,
      root: 106,
      term: "Limbiska systemet",
      definition:
        "Strukturer som deltar i bland annat känslor, motivation och minne; exempelvis amygdala och hippocampus.",
      p: 0,
    },
    {
      id: 107,
      root: 107,
      term: "Kreativitet",
      definition:
        "Förmåga att skapa nya och originella idéer eller alternativ som hjälper vid problemlösning.",
      p: 1,
    },
    {
      id: 108,
      root: 108,
      term: "Källmaterial",
      definition:
        "Material som används som forskningsdata, till exempel dagböcker eller brev.",
      p: 0,
    },
    {
      id: 109,
      root: 109,
      term: "Närmandemotivation",
      definition: "Strävan efter positiva utfall.",
      p: 2,
    },
    {
      id: 110,
      root: 110,
      term: "Modellinlärning",
      definition: "Inlärning genom att iaktta andras beteende.",
      p: 2,
    },
    {
      id: 111,
      root: 111,
      term: "Amygdala (mandelkärnan)",
      definition:
        "Kärna i tinningloben som bland annat deltar i känslobearbetning, hotbedömning och minne.",
      p: 0,
    },
    {
      id: 112,
      root: 112,
      term: "Upplopp",
      definition:
        "Masshändelse präglad av fientlighet där en folkmassa gör motstånd mot något eller någon.",
      p: 0,
    },
    {
      id: 113,
      root: 113,
      term: "Mentalisering (theory of mind)",
      definition:
        "Förmåga att förstå att andra har egna tankar, kunskaper, önskningar och avsikter.",
      p: 1,
    },
    {
      id: 114,
      root: 114,
      term: "Psykisk störning",
      definition:
        "Psykiska besvär som är ihållande och medför lidande eller försämrad funktionsförmåga.",
      p: 2,
    },
    {
      id: 115,
      root: 115,
      term: "Psykisk hälsa",
      definition:
        "Psykiskt välbefinnande och förmåga att hantera omgivningens krav.",
      p: 2,
    },
    {
      id: 116,
      root: 116,
      term: "Psyke",
      definition:
        "Individens inre upplevelsevärld, bland annat tankar, minnen, känslor och varseblivning.",
      p: 1,
    },
    {
      id: 117,
      root: 117,
      term: "Förstämningssyndrom",
      definition:
        "Psykisk störning där stämningsläget är centralt, exempelvis depression eller bipolärt syndrom.",
      p: 2,
    },
    {
      id: 118,
      root: 118,
      term: "Njutningsorientering",
      definition:
        "Kulturell dimension om hur fritt människor får tillfredsställa sina önskningar och hur detta regleras av normer.",
      p: 2,
    },
    {
      id: 119,
      root: 119,
      term: "Hedonism",
      definition:
        "Värde som betonar njutning och att ha det behagligt i livet.",
      p: 2,
    },
    {
      id: 120,
      root: 120,
      term: "Jaget (självet)",
      definition:
        "Upplevelsen av sig själv som en person som är skild från andra, samt beskrivningar av vem man är.",
      p: 0,
    },
    {
      id: 121,
      root: 121,
      term: "Självbild (jaguppfattning)",
      definition:
        "Relativt varaktig uppfattning om hur man är; ett omfattande schema om sig själv.",
      p: 0,
    },
    {
      id: 122,
      root: 122,
      term: "Självförmåga (tilltro till den egna förmågan)",
      definition: "Tilltro till den egna förmågan att klara en viss uppgift.",
      p: 0,
    },
    {
      id: 123,
      root: 123,
      term: "Moral",
      definition:
        "Etiska föreställningar om vad som är gott eller ont, rätt eller fel.",
      p: 1,
    },
    {
      id: 124,
      root: 124,
      term: "Motivation",
      definition: "Samlingen av motiv som sätter igång och riktar handlandet.",
      p: 0,
    },
    {
      id: 125,
      root: 155,
      term: "Formbarhet",
      definition:
        "Nervsystemets förmåga att förändra sin struktur och funktion.",
      p: 2,
    },
    {
      id: 126,
      root: 126,
      term: "Öppenhet för förändring – bevarande",
      definition:
        "Dimension i Schwartz värdemodell som ställer exempelvis stimulans mot tradition och trygghet.",
      p: 2,
    },
    {
      id: 127,
      root: 127,
      term: "Förändringsmotstånd",
      definition:
        "Motstånd mot planerad eller pågående förändring, eller svårighet att anpassa sig.",
      p: 1,
    },
    {
      id: 128,
      root: 128,
      term: "Narrativ",
      definition:
        "Berättelsebaserad; personligheten kan förstås genom individens livsberättelse.",
      p: 0,
    },
    {
      id: 129,
      root: 129,
      term: "Narcissism",
      definition:
        "Personlighetsdrag som i varierande grad yttrar sig i en önskan om uppmärksamhet och beundran.",
      p: 2,
    },
    {
      id: 130,
      root: 130,
      term: "Neuroticism",
      definition:
        "Ett av de fem stora personlighetsdragen; benägenhet till oro och negativa känslor. Motsatsen är emotionell stabilitet.",
      p: 0,
    },
    {
      id: 131,
      root: 131,
      term: "Normalfördelning",
      definition:
        "Symmetrisk, klockformad fördelning med en topp kring medelvärdet.",
      p: 1,
    },
    {
      id: 132,
      root: 132,
      term: "Norm",
      definition:
        "Skriven eller oskriven regel för beteende i en grupp eller gemenskap.",
      p: 1,
    },
    {
      id: 133,
      root: 133,
      term: "Observation",
      definition:
        "Datainsamling genom att så objektivt som möjligt iaktta deltagarnas beteende.",
      p: 0,
    },
    {
      id: 134,
      root: 134,
      term: "Åskådareffekten",
      definition:
        "En enskild persons benägenhet att hjälpa kan minska när andra är närvarande, bland annat genom ansvarsspridning.",
      p: 0,
    },
    {
      id: 135,
      root: 135,
      term: "Operationaliserad",
      definition: "Omvandlad till en konkret och mätbar variabel.",
      p: 0,
    },
    {
      id: 136,
      root: 136,
      term: "Optimism",
      definition:
        "Hoppfull inställning och benägenhet att se positiva möjligheter.",
      p: 2,
    },
    {
      id: 137,
      root: 137,
      term: "Urval (stickprov)",
      definition:
        "De personer eller fall som väljs från populationen för en undersökning.",
      p: 1,
    },
    {
      id: 138,
      root: 138,
      term: "Pannloben",
      definition:
        "Främre delen av hjärnan; deltar bland annat i målstyrning, arbetsminne och reglering av handlingar.",
      p: 2,
    },
    {
      id: 139,
      root: 139,
      term: "Panik",
      definition:
        "Stark skräck; inom socialpsykologin en masshändelse präglad av intensiv rädsla.",
      p: 0,
    },
    {
      id: 140,
      root: 140,
      term: "Spegelneuron",
      definition:
        "Nervcell som kan aktiveras både när en handling utförs och när en liknande handling observeras. Sådana celler identifierades först hos makaker.",
      p: 0,
    },
    {
      id: 141,
      root: 141,
      term: "Exponeringseffekten (mere exposure)",
      definition:
        "Upprepad exponering för något kan leda till en mer positiv attityd till det.",
      p: 1,
    },
    {
      id: 142,
      root: 142,
      term: "Arvsmassa",
      definition: "En organisms samlade genetiska material.",
      p: 0,
    },
    {
      id: 143,
      root: 143,
      term: "Samspel mellan arv och miljö",
      definition:
        "Individens utveckling genom den fortlöpande ömsesidiga påverkan mellan genetiska och miljömässiga faktorer.",
      p: 0,
    },
    {
      id: 144,
      root: 144,
      term: "Tradition",
      definition: "Företeelse eller sed som bevaras i en gemenskap över tid.",
      p: 2,
    },
    {
      id: 145,
      root: 145,
      term: "Tradition som värde",
      definition:
        "Respekt för kulturella och religiösa traditioner, ödmjukhet och måttfullhet.",
      p: 2,
    },
    {
      id: 146,
      root: 146,
      term: "Ärftlig egenskap",
      definition:
        "Egenskap som förs vidare via arvsanlag från föräldrar till barn.",
      p: 0,
    },
    {
      id: 147,
      root: 147,
      term: "Heritabilitet (ärftlighetsgrad)",
      definition:
        "Andelen av variationen i en egenskap som i en viss population och miljö kan förklaras av genetiska skillnader.",
      p: 0,
    },
    {
      id: 148,
      root: 148,
      term: "Personlighet",
      definition:
        "Individens relativt varaktiga helhet av psykiska egenskaper och typiska sätt att tänka, känna och handla i samspel med miljön.",
      p: 0,
    },
    {
      id: 149,
      root: 149,
      term: "Personlighetssyndrom",
      definition:
        "Varaktiga och oflexibla personlighetsmönster som orsakar betydande lidande eller funktionsproblem.",
      p: 0,
    },
    {
      id: 150,
      root: 150,
      term: "Personlighetspsykologi",
      definition:
        "Psykologins område som studerar individuella skillnader och hur personligheten fungerar.",
      p: 0,
    },
    {
      id: 151,
      root: 151,
      term: "Personlighetsdrag",
      definition:
        "Relativt varaktig benägenhet att bete sig på ett visst sätt i olika situationer.",
      p: 0,
    },
    {
      id: 152,
      root: 152,
      term: "Dragteori",
      definition:
        "Teori som beskriver individuella skillnader i personligheten med hjälp av drag, exempelvis Big Five.",
      p: 0,
    },
    {
      id: 153,
      root: 153,
      term: "Longitudinell studie",
      definition:
        "Undersökning som följer samma deltagare över en längre tid för att studera förändring.",
      p: 2,
    },
    {
      id: 154,
      root: 154,
      term: "Långsiktig – kortsiktig orientering",
      definition:
        "Kulturell dimension som handlar om hur långsiktigt verksamhet och mål planeras.",
      p: 2,
    },
    {
      id: 155,
      root: 155,
      term: "Plasticitet",
      definition:
        "Nervsystemets förmåga att förändra sin struktur och funktion.",
      p: 2,
    },
    {
      id: 156,
      root: 156,
      term: "Sherifs lägerexperiment",
      definition:
        "Studie av konflikter och samarbete mellan grupper på 1950-talet.",
      p: 2,
    },
    {
      id: 157,
      root: 157,
      term: "Polarisering",
      definition:
        "Tilltagande uppdelning i motstående läger, exempelvis i politiska åsikter.",
      p: 0,
    },
    {
      id: 158,
      root: 158,
      term: "Population",
      definition:
        "Den helhet av personer eller fall som forskningen avser att undersöka.",
      p: 0,
    },
    {
      id: 159,
      root: 159,
      term: "Proaktivt samspel",
      definition:
        "Individen söker sig aktivt till en miljö som passar de egna egenskaperna.",
      p: 0,
    },
    {
      id: 160,
      root: 160,
      term: "Projektivt test",
      definition:
        "Psykologiskt test med mångtydiga stimuli, där svaren antas spegla icke-medvetna motiv och känslor.",
      p: 1,
    },
    {
      id: 161,
      root: 161,
      term: "Prosopagnosi",
      definition: "Svårighet att känna igen ansikten.",
      p: 1,
    },
    {
      id: 162,
      root: 162,
      term: "Psykologiskt test",
      definition:
        "Datainsamlingsmetod för att bedöma exempelvis psykiskt tillstånd eller personlighet.",
      p: 0,
    },
    {
      id: 163,
      root: 163,
      term: "Hjässloben",
      definition:
        "Övre del av storhjärnan som bland annat deltar i känselbearbetning och rumslig kognition.",
      p: 2,
    },
    {
      id: 164,
      root: 164,
      term: "Reaktivt samspel",
      definition:
        "Individen tolkar omgivningen på sitt eget sätt och reagerar enligt sin tolkning.",
      p: 0,
    },
    {
      id: 165,
      root: 165,
      term: "Reliabilitet",
      definition:
        "Mätningens tillförlitlighet och stabilitet när det som mäts inte förändras.",
      p: 0,
    },
    {
      id: 166,
      root: 215,
      term: "Replikationskrisen",
      definition:
        "Problem med att upprepa tidigare forskningsresultat, bland annat inom psykologi och socialpsykologi.",
      p: 1,
    },
    {
      id: 167,
      root: 167,
      term: "Oberoende variabel",
      definition:
        "Variabel som forskaren ändrar i ett experiment för att undersöka dess effekt.",
      p: 1,
    },
    {
      id: 168,
      root: 168,
      term: "Beroende variabel",
      definition:
        "Utfallet som mäts för att undersöka effekten av det forskaren varierar i ett experiment.",
      p: 1,
    },
    {
      id: 169,
      root: 169,
      term: "Roll",
      definition:
        "Förväntningar på hur en person i en viss social position ska bete sig.",
      p: 0,
    },
    {
      id: 170,
      root: 170,
      term: "Grupp",
      definition:
        "Minst två personer med samspel och gemensamma mål; i vidare definitioner även en folkmassa med gemensamt uppmärksamhetsobjekt.",
      p: 0,
    },
    {
      id: 171,
      root: 171,
      term: "Gruppdynamik",
      definition: "Det fortlöpande samspelet mellan gruppmedlemmarna.",
      p: 0,
    },
    {
      id: 172,
      root: 172,
      term: "Uppnådd identitet",
      definition:
        "Fas där individen efter en period av utforskande har funnit en relativt stabil uppfattning om sig själv, sina värderingar och sin plats i världen.",
      p: 2,
    },
    {
      id: 173,
      root: 173,
      term: "Sanktion",
      definition:
        "Konsekvens, exempelvis ogillande, som kan styra människor att följa normer.",
      p: 1,
    },
    {
      id: 174,
      root: 174,
      term: "Sexuell identitet",
      definition: "Individens uppfattning om sin egen sexualitet.",
      p: 2,
    },
    {
      id: 175,
      root: 175,
      term: "Simuleringsmodellen",
      definition:
        "Tanken att hjärnan simulerar andras beteende och uttryck för att bidra till förståelsen av deras mentala tillstånd.",
      p: 1,
    },
    {
      id: 176,
      root: 179,
      term: "Inre modell",
      definition:
        "Mental struktur baserad på tidigare erfarenheter och kunskap, som styr tolkning och handlande.",
      p: 0,
    },
    {
      id: 177,
      root: 177,
      term: "Ingrupp",
      definition: "Den grupp man själv upplever sig tillhöra, vi.",
      p: 0,
    },
    {
      id: 178,
      root: 178,
      term: "Inåtriktning",
      definition:
        "Den lägre änden av extraversionsdimensionen, ofta förknippad med reserverat beteende.",
      p: 0,
    },
    {
      id: 179,
      root: 179,
      term: "Schema",
      definition:
        "Mental struktur baserad på tidigare erfarenheter och kunskap, som styr tolkning och handlande.",
      p: 0,
    },
    {
      id: 180,
      root: 180,
      term: "Socialt dilemma",
      definition:
        "Situation där den enskildes intresse står i konflikt med gruppens gemensamma intresse.",
      p: 2,
    },
    {
      id: 181,
      root: 181,
      term: "Social perception",
      definition:
        "Hur vi uppfattar andra människor och tolkar orsakerna till deras beteende.",
      p: 0,
    },
    {
      id: 182,
      root: 182,
      term: "Social identitet",
      definition:
        "Den del av identiteten som grundar sig på medlemskap i grupper man identifierar sig med.",
      p: 0,
    },
    {
      id: 183,
      root: 183,
      term: "Social kategori",
      definition:
        "Grupp grundad på gemensam kategori, utan krav på nära samspel eller gemensamma mål.",
      p: 0,
    },
    {
      id: 184,
      root: 184,
      term: "Social neurovetenskap",
      definition:
        "Studerar socialt beteende och bearbetning av social information med hjärnforskningsmetoder.",
      p: 0,
    },
    {
      id: 185,
      root: 185,
      term: "Socialpsykologi",
      definition:
        "Vetenskap om individen som gruppmedlem, social påverkan och processer inom och mellan grupper.",
      p: 0,
    },
    {
      id: 186,
      root: 186,
      term: "Teorin om social identitet",
      definition:
        "Tajfels och Turners teori om hur grupptillhörighet och positiv åtskillnad från utgrupper formar social identitet.",
      p: 0,
    },
    {
      id: 187,
      root: 187,
      term: "Socialt önskvärda svar",
      definition:
        "Benägenhet att besvara frågor så att svaren framstår som socialt accepterade.",
      p: 1,
    },
    {
      id: 188,
      root: 188,
      term: "Sociala färdigheter",
      definition:
        "Förmåga till samspel, känslouttryck, tolkning av andra och konstruktiv konflikthantering.",
      p: 0,
    },
    {
      id: 189,
      root: 189,
      term: "Socialisation",
      definition:
        "Livslång process där individen tillägnar sig gemenskapens värden, normer och föreställningar.",
      p: 1,
    },
    {
      id: 190,
      root: 190,
      term: "Sociokognitiv personlighetsteori",
      definition:
        "Teori som betonar samspelet mellan individens tankar och känslor, handlingar och miljö.",
      p: 0,
    },
    {
      id: 191,
      root: 191,
      term: "Vänlighet (tillmötesgående)",
      definition:
        "Ett av de fem stora personlighetsdragen; förknippat med hänsyn, samarbete och tillit.",
      p: 0,
    },
    {
      id: 192,
      root: 192,
      term: "Standardiserat test",
      definition:
        "Test som genomförs och bedöms på jämförbart sätt för alla deltagare.",
      p: 0,
    },
    {
      id: 193,
      root: 193,
      term: "Status",
      definition: "Social ställning som hör samman med en roll.",
      p: 0,
    },
    {
      id: 194,
      root: 194,
      term: "Stereotyp",
      definition:
        "Generaliserande föreställning om en grupp som bortser från individuella skillnader.",
      p: 0,
    },
    {
      id: 195,
      root: 195,
      term: "Stereotypinnehållsmodellen",
      definition:
        "Modell som delar in stereotypa föreställningar om grupper enligt dimensionerna värme och kompetens.",
      p: 1,
    },
    {
      id: 196,
      root: 196,
      term: "Stigma",
      definition:
        "Social stämpling där en tillskriven egenskap kopplas till stereotyper och kan leda till lägre status eller diskriminering.",
      p: 0,
    },
    {
      id: 197,
      root: 197,
      term: "Könsidentitet",
      definition: "En persons upplevelse av sitt eget kön.",
      p: 2,
    },
    {
      id: 198,
      root: 198,
      term: "Prestation",
      definition: "Värde som betonar framgång, duglighet och ambition.",
      p: 2,
    },
    {
      id: 199,
      root: 199,
      term: "Symbolisk rasism",
      definition:
        "Begrepp från amerikansk forskning om föreställningar där negativa attityder till svarta amerikaner förenas med påståenden om exempelvis arbetsmoral och individuellt ansvar.",
      p: 2,
    },
    {
      id: 200,
      root: 200,
      term: "Synergi",
      definition:
        "Samverkan där det gemensamma resultatet kan överstiga de enskilda insatsernas summa.",
      p: 0,
    },
    {
      id: 201,
      root: 201,
      term: "Diskriminering",
      definition:
        "Ojämlik behandling på grund av en persons eller grupps egenskaper; kan bestå i handlingar eller underlåtenhet att handla.",
      p: 0,
    },
    {
      id: 202,
      root: 202,
      term: "Orsakssamband",
      definition: "Förhållande där en händelse orsakar en annan.",
      p: 2,
    },
    {
      id: 203,
      root: 203,
      term: "Haloeffekten",
      definition:
        "Ett allmänt intryck eller en framträdande egenskap färgar bedömningen av andra egenskaper hos samma person.",
      p: 0,
    },
    {
      id: 204,
      root: 204,
      term: "Fallstudie",
      definition:
        "Forskningsansats där ett enskilt fall, till exempel en person eller en grupp, studeras ingående.",
      p: 1,
    },
    {
      id: 205,
      root: 205,
      term: "ADHD",
      definition:
        "Neuropsykiatrisk funktionsnedsättning som bland annat kan innebära svårigheter med uppmärksamhet och impulsreglering.",
      p: 2,
    },
    {
      id: 206,
      root: 206,
      term: "Mål",
      definition: "Något individen strävar efter att uppnå.",
      p: 1,
    },
    {
      id: 207,
      root: 207,
      term: "Uppgiftsorienterad grupp",
      definition:
        "Grupp med ett gemensamt uppgiftsmål, exempelvis ett arbetslag.",
      p: 0,
    },
    {
      id: 208,
      root: 208,
      term: "Uppgifts- eller relationsorientering",
      definition:
        "Kulturell dimension som beskriver hur konkurrens och prestation respektive samarbete och relationer betonas.",
      p: 2,
    },
    {
      id: 209,
      root: 209,
      term: "Temperament",
      definition:
        "Medfödd, biologiskt grundad benägenhet att reagera på omgivningen.",
      p: 0,
    },
    {
      id: 210,
      root: 210,
      term: "Temperamentsdrag",
      definition:
        "Enskilda egenskaper i temperamentet, exempelvis aktivitet, rytmicitet eller försiktighet.",
      p: 0,
    },
    {
      id: 211,
      root: 211,
      term: "Alexander Thomas",
      definition:
        "Forskare som tillsammans med Stella Chess beskrev tre temperamentstyper och mellanformer hos barn.",
      p: 0,
    },
    {
      id: 212,
      root: 212,
      term: "Datainsamlingsmetod",
      definition:
        "Sätt att samla forskningsdata, exempelvis intervju, frågeformulär eller fysiologisk mätning.",
      p: 0,
    },
    {
      id: 213,
      root: 213,
      term: "Semantiskt minne",
      definition:
        "Långtidsminne för allmänna fakta, begrepp och ords betydelser.",
      p: 2,
    },
    {
      id: 214,
      root: 214,
      term: "Handlings- och tolkningsstil",
      definition:
        "Typiska sätt för individen att tolka och hantera olika situationer.",
      p: 0,
    },
    {
      id: 215,
      root: 215,
      term: "Reproducerbarhetskrisen",
      definition:
        "Problem med att upprepa tidigare forskningsresultat, bland annat inom psykologi och socialpsykologi.",
      p: 1,
    },
    {
      id: 216,
      root: 216,
      term: "Lydnad",
      definition: "Benägenhet att följa order från en auktoritet.",
      p: 0,
    },
    {
      id: 217,
      root: 217,
      term: "Milgrams lydnadsexperiment",
      definition:
        "Studie från 1960-talet där deltagare trodde att de gav en annan person elstötar på uppmaning av en forskare.",
      p: 0,
    },
    {
      id: 218,
      root: 218,
      term: "Transaktivt minne",
      definition:
        "Gemensamt minnessystem: vetskap om vem som vet vad i en grupp.",
      p: 0,
    },
    {
      id: 219,
      root: 219,
      term: "Transformativt lärande",
      definition:
        "Lärande som förändrar grundläggande föreställningar om människan och hennes relation till omvärlden.",
      p: 2,
    },
    {
      id: 220,
      root: 220,
      term: "Nervkärna (nucleus)",
      definition:
        "Avgränsad grupp av nervcellskroppar i centrala nervsystemet, med särskilda funktioner.",
      p: 2,
    },
    {
      id: 221,
      root: 221,
      term: "Samvetsgrannhet",
      definition:
        "Ett av de fem stora personlighetsdragen; förknippat med ordningsamhet, eftertanke och pliktkänsla.",
      p: 0,
    },
    {
      id: 222,
      root: 222,
      term: "Forskningsansats",
      definition:
        "Övergripande sätt att genomföra forskning, exempelvis experimentell, korrelationell eller deskriptiv forskning eller en fallstudie.",
      p: 1,
    },
    {
      id: 223,
      root: 223,
      term: "Utgrupp",
      definition:
        "En grupp som man själv inte upplever sig tillhöra, de andra.",
      p: 0,
    },
    {
      id: 224,
      root: 224,
      term: "Utåtriktning",
      definition:
        "Ett av de fem stora personlighetsdragen, förknippat med socialitet och aktivitet.",
      p: 0,
    },
    {
      id: 225,
      root: 225,
      term: "Universell",
      definition: "Allmängiltig eller världsomfattande.",
      p: 0,
    },
    {
      id: 226,
      root: 226,
      term: "Universalism",
      definition:
        "Värde som betonar förståelse, respekt och omsorg om alla människor och naturen.",
      p: 2,
    },
    {
      id: 227,
      root: 227,
      term: "Föreställning",
      definition:
        "Uppfattning om att ett påstående är sant, grundad på tro eller övertygelse.",
      p: 2,
    },
    {
      id: 228,
      root: 228,
      term: "Validitet",
      definition:
        "Giltighet: i vilken grad ett test faktiskt mäter det som det avser att mäta.",
      p: 0,
    },
    {
      id: 229,
      root: 229,
      term: "Vit substans",
      definition:
        "Nervvävnad som till stor del består av axoner, många omgivna av ljusa myelinskidor.",
      p: 2,
    },
    {
      id: 230,
      root: 230,
      term: "Makt",
      definition: "Värde som betonar social ställning, inflytande och rikedom.",
      p: 2,
    },
    {
      id: 231,
      root: 231,
      term: "Maktdistans",
      definition:
        "Kulturell dimension som beskriver i vilken grad ojämlik maktfördelning accepteras.",
      p: 1,
    },
    {
      id: 232,
      root: 88,
      term: "Nätverksintelligens",
      definition:
        "Intellektuell förmåga på gruppnivå, exempelvis gruppens gemensamma kunskap.",
      p: 0,
    },
    {
      id: 233,
      root: 233,
      term: "Hatretorik",
      definition:
        "Kommunikation som sprider eller uppviglar till hat mot en person eller grupp.",
      p: 2,
    },
    {
      id: 234,
      root: 234,
      term: "Femfaktormodellen",
      definition:
        "Modell med fem breda drag: extraversion, neuroticism, samvetsgrannhet, vänlighet och öppenhet för erfarenheter.",
      p: 0,
    },
    {
      id: 235,
      root: 235,
      term: "Visdom",
      definition:
        "Djup förståelse som bygger på erfarenheter, kunskap och färdigheter.",
      p: 1,
    },
    {
      id: 236,
      root: 236,
      term: "Aschs linjeexperiment",
      definition:
        "Klassiskt konformitetsexperiment från 1950-talet med bedömning av linjers längd.",
      p: 0,
    },
    {
      id: 237,
      root: 237,
      term: "Massfluga",
      definition:
        "Masshändelse präglad av optimism och förväntan, exempelvis rusning till en rea.",
      p: 0,
    },
    {
      id: 238,
      root: 238,
      term: "Stimulans",
      definition:
        "Värde som betonar ett spännande, omväxlande liv med utmaningar.",
      p: 2,
    },
    {
      id: 239,
      root: 239,
      term: "Samspel",
      definition: "Verbal eller icke-verbal kommunikation mellan människor.",
      p: 1,
    },
    {
      id: 240,
      root: 240,
      term: "Instrumentellt värde",
      definition: "Något som värderas som ett medel för att uppnå något annat.",
      p: 2,
    },
    {
      id: 241,
      root: 241,
      term: "Signalsubstans",
      definition:
        "Kemiskt ämne som förmedlar signaler mellan nervceller i synapserna.",
      p: 2,
    },
    {
      id: 242,
      root: 242,
      term: "Ohämmat temperament",
      definition:
        "Medfödd benägenhet att nyfiket och positivt närma sig nya situationer och människor.",
      p: 0,
    },
    {
      id: 243,
      root: 243,
      term: "Undvikandemotivation",
      definition: "Strävan efter att undvika negativa utfall.",
      p: 2,
    },
    {
      id: 244,
      root: 244,
      term: "WAIS",
      definition:
        "Wechsler Adult Intelligence Scale, ett vanligt intelligenstest för vuxna.",
      p: 1,
    },
    {
      id: 245,
      root: 245,
      term: "Konformitet som värde",
      definition:
        "Värde som betonar lydnad, självdisciplin och respekt för andra.",
      p: 2,
    },
    {
      id: 246,
      root: 246,
      term: "Allmänningens tragedi",
      definition:
        "En gemensam, begränsad resurs riskerar att överutnyttjas när var och en tjänar på sin egen användning och kostnaden delas av alla.",
      p: 2,
    },
    {
      id: 247,
      root: 247,
      term: "Intelligens",
      definition:
        "Psykisk förmåga som bland annat visar sig i slutledning, lärande, planering och problemlösning.",
      p: 0,
    },
    {
      id: 248,
      root: 248,
      term: "Intelligenskvot (IQ)",
      definition:
        "Mått på hur en person presterar i intelligenstest jämfört med en normgrupp.",
      p: 1,
    },
    {
      id: 249,
      root: 249,
      term: "Intelligensprofil",
      definition:
        "Profil över prestationer inom intelligenstestets olika delområden.",
      p: 1,
    },
    {
      id: 250,
      root: 250,
      term: "Intelligenstest",
      definition:
        "Uppgiftsserie utformad för att bedöma intelligens, exempelvis WAIS.",
      p: 1,
    },
  ],
  chapters: [
    {
      n: 1,
      title: "Personlighet, jaget och självbilden",
      summary:
        "Personligheten är en relativt varaktig helhet av psykiska egenskaper. Drag är tendenser, inte regler. Jaget är upplevelsen av att vara en egen person; självbilden är uppfattningen om hur man är. Scheman och respons påverkar självbilden.",
      questions: [
        {
          id: "c1-0",
          p: 0,
          prompt: "Vad innebär personlighetens relativa stabilitet?",
          answer:
            "Individens relativa position jämfört med jämnåriga kan bestå även när dragen förändras.",
          options: [
            "Individens relativa position jämfört med jämnåriga kan bestå även när dragen förändras.",
            "Personligheten förändras aldrig.",
            "Personligheten slutar förändras vid 19 års ålder.",
            "Alla drag är helt medfödda.",
          ],
        },
        {
          id: "c1-1",
          p: 0,
          prompt: "Vad skiljer jaget från självbilden?",
          answer:
            "Jaget är upplevelsen av att vara en egen person; självbilden beskriver hur man är.",
          options: [
            "Jaget är upplevelsen av att vara en egen person; självbilden beskriver hur man är.",
            "Jaget är utseendet och självbilden är arvet.",
            "Jaget är endast grupptillhörighet.",
            "Självbilden är en medfödd reaktionsstil.",
          ],
        },
        {
          id: "c1-2",
          p: 2,
          prompt:
            "En elev tror sig vara dålig på att tala och lägger bara märke till negativ respons. Vad förklarar det?",
          answer: "Selektiv informationssökning styrd av självbilden.",
          options: [
            "Selektiv informationssökning styrd av självbilden.",
            "Flytande intelligens.",
            "Socialt dilemma.",
            "Genetisk mutation.",
          ],
        },
        {
          id: "c1-3",
          p: 0,
          prompt:
            "Varför räcker inte ett personlighetsdrag för att förutsäga en enskild handling?",
          answer:
            "Situation, motivation och tolkningar påverkar också beteendet.",
          options: [
            "Situation, motivation och tolkningar påverkar också beteendet.",
            "Drag har ingen koppling till beteende.",
            "Alla människor har samma drag.",
            "Beteendet bestäms endast av gener.",
          ],
        },
        {
          id: "c1-4",
          p: 0,
          prompt: "Vad studerar personlighetspsykologin?",
          answer: "Individuella skillnader och hur personligheten fungerar.",
          options: [
            "Individuella skillnader och hur personligheten fungerar.",
            "Endast hjärnans anatomi.",
            "Enbart gruppers politiska beslut.",
            "Bara psykiska störningar.",
          ],
        },
        {
          id: "c1-5",
          p: 0,
          prompt: "Jämför personligheten, jaget, självbilden och temperamentet.",
          answer:
            "Personlighet: relativt stabil helhet av psykiska egenskaper. Jaget: upplevelsen av att vara en egen person. Självbild: uppfattningen om egna egenskaper, roller och övertygelser. Temperament: medfödd reaktionsgrund som personligheten utvecklas på. Ge exempel och beakta miljön.",
          options: [],
        },
      ],
    },
    {
      n: 2,
      title: "Personlighetsforskning",
      summary:
        "Psykologer använder intervjuer, formulär, observationer, fysiologiska mätningar och test. Operationalisering gör egenskaper mätbara; reliabilitet, validitet och standardisering är centrala.",
      questions: [
        {
          id: "c2-0",
          p: 0,
          prompt:
            "Ett mätinstrument ger alltid samma felaktiga resultat. Hur kan dess reliabilitet och validitet beskrivas?",
          answer: "Det har hög reliabilitet men saknar validitet.",
          options: [
            "Det har hög reliabilitet men saknar validitet.",
            "Det har hög validitet men låg reliabilitet.",
            "Det har både hög validitet och hög reliabilitet.",
            "Det har varken hög reliabilitet eller hög validitet.",
          ],
        },
        {
          id: "c2-1",
          p: 0,
          prompt:
            "En forskare omvandlar blyghet till poäng på ett formulär. Vad kallas det?",
          answer: "Operationalisering.",
          options: [
            "Operationalisering.",
            "Replikation.",
            "Socialisation.",
            "Faktoranalys.",
          ],
        },
        {
          id: "c2-2",
          p: 0,
          prompt: "Hur standardiseras ett test?",
          answer:
            "Samma instruktioner, jämförbara förhållanden och enhetlig poängsättning.",
          options: [
            "Samma instruktioner, jämförbara förhållanden och enhetlig poängsättning.",
            "Varje deltagare får olika instruktioner.",
            "Endast de bästa resultaten sparas.",
            "Testet genomförs utan bedömningskriterier.",
          ],
        },
        {
          id: "c2-3",
          p: 1,
          prompt: "Vad gör man i erfarenhetsurvalsmetoden?",
          answer: "Rapporterar upplevelser upprepade gånger i vardagen.",
          options: [
            "Rapporterar upplevelser upprepade gånger i vardagen.",
            "Gör ett enda intelligenstest.",
            "Studerar enbart genetiska data.",
            "Jämför enbart dagböcker från barndomen.",
          ],
        },
        {
          id: "c2-4",
          p: 1,
          prompt: "Vad kan försvåra tolkningen av självskattningar?",
          answer: "Socialt önskvärda svar och olika tolkningar av frågorna.",
          options: [
            "Socialt önskvärda svar och olika tolkningar av frågorna.",
            "Att alla frågor är standardiserade.",
            "Att urvalet är representativt.",
            "Att flera metoder kombineras.",
          ],
        },
        {
          id: "c2-5",
          p: 2,
          prompt:
            "Vad fann Jonason och kollegor (2021) i studien om ghosting, alltså att avsluta kontakten utan förklaring?",
          answer:
            "Högre värden på den mörka triadens drag samvarierade med större acceptans för ghosting i kortvariga relationer.",
          options: [
            "Högre värden på den mörka triadens drag samvarierade med större acceptans för ghosting i kortvariga relationer.",
            "Dragen bevisades orsaka ghosting.",
            "Resultaten gäller säkert alla människor.",
            "Studien visar att miljön saknar betydelse.",
          ],
        },
        {
          id: "c2-6",
          p: 0,
          prompt:
            "Planera en studie om samvetsgrannhet och bedöm mätinstrumentets kvalitet.",
          answer:
            "Definiera egenskapen och operationalisera den med flera påståenden. Standardisera instruktioner och poängsättning och bedöm reliabilitet och validitet. Välj ett lämpligt urval, beakta snedvridningar i självskattning och komplettera med observation.",
          options: [],
        },
        {
          id: "c2-7",
          p: 0,
          prompt: "Vad skiljer validitet från reliabilitet?",
          answer:
            "Validitet gäller om rätt egenskap mäts, reliabilitet mätningens stabilitet.",
          options: [
            "Validitet gäller om rätt egenskap mäts, reliabilitet mätningens stabilitet.",
            "Båda betyder exakt samma sak.",
            "Validitet gäller urvalets storlek, reliabilitet deltagarnas ålder.",
            "Reliabilitet betyder att testet alltid mäter rätt egenskap.",
          ],
        },
        {
          id: "c2-8",
          p: 1,
          prompt: "Vad är grundidén med projektiva test?",
          answer:
            "Tolkningar av mångtydiga stimuli antas spegla även icke-medvetna aspekter.",
          options: [
            "Tolkningar av mångtydiga stimuli antas spegla även icke-medvetna aspekter.",
            "Testet mäter endast puls.",
            "Testet består alltid av räkneuppgifter.",
            "Testet kan objektivt avslöja alla omedvetna motiv.",
          ],
        },
      ],
    },
    {
      n: 3,
      title: "Arv och miljö",
      summary:
        "Personlighet utvecklas i dynamiskt samspel mellan arv, miljö och egna val. Heritabilitet gäller variation i en population, inte en enskild persons genetiska andel.",
      questions: [
        {
          id: "c3-0",
          p: 0,
          prompt: "Vad betyder en heritabilitet på 0,5?",
          answer:
            "Ungefär hälften av variationen i egenskapen i populationen förklaras av genetiska skillnader.",
          options: [
            "Ungefär hälften av variationen i egenskapen i populationen förklaras av genetiska skillnader.",
            "Hälften av varje persons egenskaper är genetiskt bestämda.",
            "Miljön saknar betydelse.",
            "Egenskapen är oföränderlig.",
          ],
        },
        {
          id: "c3-1",
          p: 0,
          prompt:
            "Två barn reagerar olika på samma spökhistoria. Vilken typ av samspel illustrerar detta?",
          answer: "Reaktivt.",
          options: ["Reaktivt.", "Evokativt.", "Proaktivt.", "Standardiserat."],
        },
        {
          id: "c3-2",
          p: 0,
          prompt:
            "Ett lugnt barn får ett lugnt bemötande av vuxna. Vilken typ av samspel illustrerar detta?",
          answer: "Evokativt.",
          options: [
            "Evokativt.",
            "Reaktivt.",
            "Proaktivt.",
            "Korrelationellt.",
          ],
        },
        {
          id: "c3-3",
          p: 0,
          prompt:
            "En musikintresserad ung person söker sig till ett band. Vilken typ av samspel illustrerar detta?",
          answer: "Proaktivt.",
          options: ["Proaktivt.", "Evokativt.", "Reaktivt.", "Passivt."],
        },
        {
          id: "c3-4",
          p: 0,
          prompt: "Varför jämförs enäggs- och tvåäggstvillingar?",
          answer: "För att bedöma arvets bidrag till variation i egenskaper.",
          options: [
            "För att bedöma arvets bidrag till variation i egenskaper.",
            "För att visa att miljön aldrig påverkar.",
            "För att exakt bestämma den genetiska andelen av en enskild persons egenskap.",
            "För att mäta gruppsammanhållning.",
          ],
        },
        {
          id: "c3-5",
          p: 0,
          prompt: "Vad skiljer medfödda egenskaper från ärftliga?",
          answer: "Även miljön före födseln kan påverka medfödda egenskaper.",
          options: [
            "Även miljön före födseln kan påverka medfödda egenskaper.",
            "Medfödda egenskaper är alltid helt genetiska.",
            "Ärftliga egenskaper uppstår endast i vuxen ålder.",
            "Begreppen är identiska.",
          ],
        },
        {
          id: "c3-6",
          p: 0,
          prompt: "Hur skiljer sig BAS och BIS?",
          answer:
            "BAS främjar närmande till belöningar; BIS bidrar till hämning vid målkonflikter.",
          options: [
            "BAS främjar närmande till belöningar; BIS bidrar till hämning vid målkonflikter.",
            "BAS hämmar närmande och BIS är en belöningsmekanism.",
            "Båda är intelligenstest.",
            "Båda mäter bara arbetsminnet.",
          ],
        },
        {
          id: "c3-7",
          p: 0,
          prompt:
            "Förklara samspelet mellan arv och miljö med tre olika exempel.",
          answer:
            "Definiera dynamiskt samspel och ge separata exempel på reaktivt, evokativt och proaktivt samspel. Förklara varför ärftlighetsgrad inte bestämmer individens öde. Beakta egna val.",
          options: [],
        },
        {
          id: "c3-8",
          p: 1,
          prompt: "Vad hjälper epigenetik oss att förstå?",
          answer:
            "Reglering av geners aktivitet utan att DNA:s bassekvens ändras.",
          options: [
            "Reglering av geners aktivitet utan att DNA:s bassekvens ändras.",
            "Att alla miljöeffekter förändrar DNA-sekvensen.",
            "Att personligheten saknar genetisk bakgrund.",
            "Att gener inte kan regleras.",
          ],
        },
        {
          id: "c3-9",
          p: 1,
          prompt: "Vad innebär maskros–orkidé-hypotesen?",
          answer:
            "Vissa individer är känsligare för både gynnsamma och ogynnsamma miljöer.",
          options: [
            "Vissa individer är känsligare för både gynnsamma och ogynnsamma miljöer.",
            "Alla reagerar lika på samma miljö.",
            "Känslighet är alltid negativ.",
            "Arv och miljö är oberoende av varandra.",
          ],
        },
      ],
    },
    {
      n: 4,
      title: "Temperament",
      summary:
        "Temperament är en medfödd, biologiskt grundad reaktionsstil. Thomas och Chess beskrev tre typer och Kagan hämmat och ohämmat temperament. Reaktivitet, självreglering och miljöns anpassning är viktiga.",
      questions: [
        {
          id: "c4-0",
          p: 0,
          prompt: "Vad är temperament?",
          answer:
            "Medfödd benägenhet att reagera på omgivningen och inre tillstånd.",
          options: [
            "Medfödd benägenhet att reagera på omgivningen och inre tillstånd.",
            "Inlärda sociala roller.",
            "Enbart självbilden.",
            "Intelligenskvoten.",
          ],
        },
        {
          id: "c4-1",
          p: 0,
          prompt: "Vilka tre temperamentstyper beskrev Thomas och Chess?",
          answer: "Lätt, svårt och långsamt anpassningsbart temperament.",
          options: [
            "Lätt, svårt och långsamt anpassningsbart temperament.",
            "Introvert, neurotisk och kreativ.",
            "Reaktivt, evokativt och proaktivt samspel.",
            "Analytiskt, kreativt och praktiskt temperament.",
          ],
        },
        {
          id: "c4-2",
          p: 0,
          prompt:
            "Ett spädbarn är försiktigt först men vänjer sig gradvis. Vilken typ?",
          answer: "Långsamt anpassningsbart.",
          options: [
            "Långsamt anpassningsbart.",
            "Lätt.",
            "Svårt.",
            "Ohämmat enligt Kagans definition.",
          ],
        },
        {
          id: "c4-3",
          p: 0,
          prompt: "Vad visade Kagans longitudinella forskning?",
          answer: "Tidig reaktivitet hade samband med senare hämning.",
          options: [
            "Tidig reaktivitet hade samband med senare hämning.",
            "Temperamentet kan aldrig förändras.",
            "Alla barn reagerar identiskt.",
            "Temperament är helt inlärt.",
          ],
        },
        {
          id: "c4-4",
          p: 0,
          prompt: "Vad innebär god anpassning mellan temperament och miljö?",
          answer: "Krav och bemötande anpassas till barnets reaktionsstil.",
          options: [
            "Krav och bemötande anpassas till barnets reaktionsstil.",
            "Barnet måste alltid förändra sitt temperament.",
            "Alla barn ska bemötas på exakt samma sätt.",
            "Temperamentet rangordnas från bäst till sämst.",
          ],
        },
        {
          id: "c4-5",
          p: 0,
          prompt:
            "Vilket hjärnområde deltar särskilt i hot- och rädslebearbetning?",
          answer: "Amygdala.",
          options: [
            "Amygdala.",
            "Primära synbarken.",
            "Hjässloben.",
            "Lillhjärnan.",
          ],
        },
        {
          id: "c4-6",
          p: 0,
          prompt: "Jämför Thomas och Chess temperamentforskning med Kagans.",
          answer:
            "Thomas och Chess: föräldrars bedömningar av nio drag, tre typer och mellanformer, långtidsuppföljning. Kagan: laboratorieobservationer, hämmat och ohämmat temperament, fysiologiska mätningar och uppföljning. Båda belyser relativ stabilitet; miljön påverkar utvecklingen.",
          options: [],
        },
        {
          id: "c4-7",
          p: 0,
          prompt: "Vad skiljer reaktivitet från självreglering?",
          answer:
            "Reaktivitet gäller reaktionens styrka, hastighet och varaktighet; självreglering hur reaktionen regleras.",
          options: [
            "Reaktivitet gäller reaktionens styrka, hastighet och varaktighet; självreglering hur reaktionen regleras.",
            "Reaktivitet är intelligens, självreglering är minne.",
            "Båda betyder hur starkt man reagerar.",
            "Självreglering är helt oberoende av erfarenheter.",
          ],
        },
        {
          id: "c4-8",
          p: 1,
          prompt: "Vad betonar Rothbarts temperamentteori?",
          answer:
            "Känslor, motivation, uppmärksamhet, reaktivitet och reglering i utvecklingen.",
          options: [
            "Känslor, motivation, uppmärksamhet, reaktivitet och reglering i utvecklingen.",
            "Enbart kroppslängd.",
            "Att temperament bara är tre oföränderliga typer.",
            "Att personlighet helt bestäms av intelligens.",
          ],
        },
      ],
    },
    {
      n: 5,
      title: "Dragteorier och Big Five",
      summary:
        "Dragteorier beskriver individuella skillnader. Femfaktormodellen beskriver fem kontinuerliga dimensioner. Faktoranalys identifierar gemensamma bakomliggande faktorer; drag bestämmer inte varje handling.",
      questions: [
        {
          id: "c5-0",
          p: 0,
          prompt: "Vilka drag ingår i Big Five?",
          answer:
            "Neuroticism, extraversion, vänlighet, samvetsgrannhet och öppenhet.",
          options: [
            "Neuroticism, extraversion, vänlighet, samvetsgrannhet och öppenhet.",
            "Intelligens, minne, språk, motivation och empati.",
            "Identitet, självbild, jaget, arv och miljö.",
            "BAS, BIS, rädsla, ilska och glädje.",
          ],
        },
        {
          id: "c5-1",
          p: 0,
          prompt: "Vad gör faktoranalys?",
          answer:
            "Identifierar underliggande gemensamma faktorer utifrån korrelationer.",
          options: [
            "Identifierar underliggande gemensamma faktorer utifrån korrelationer.",
            "Bevisar orsakssamband direkt.",
            "Mäter enbart hjärnaktivitet.",
            "Delar deltagare slumpmässigt i grupper.",
          ],
        },
        {
          id: "c5-2",
          p: 0,
          prompt: "Vilket drag förknippas med ordningsamhet och pliktkänsla?",
          answer: "Samvetsgrannhet.",
          options: [
            "Samvetsgrannhet.",
            "Neuroticism.",
            "Öppenhet.",
            "Extraversion.",
          ],
        },
        {
          id: "c5-3",
          p: 0,
          prompt: "Vad innebär att drag är kontinuerliga dimensioner?",
          answer:
            "Personer befinner sig på olika punkter mellan två ytterligheter.",
          options: [
            "Personer befinner sig på olika punkter mellan två ytterligheter.",
            "Alla hör till exakt en av fem typer.",
            "Drag finns bara hos vuxna.",
            "Drag är antingen helt närvarande eller helt frånvarande.",
          ],
        },
        {
          id: "c5-4",
          p: 2,
          prompt: "Vem utvecklade en modell med 16 personlighetsfaktorer?",
          answer: "Raymond Cattell.",
          options: [
            "Raymond Cattell.",
            "Albert Bandura.",
            "Leon Festinger.",
            "Jerome Kagan.",
          ],
        },
        {
          id: "c5-5",
          p: 2,
          prompt: "Vad begränsar faktoranalysen?",
          answer:
            "Den kan inte identifiera egenskaper som inte finns representerade i mätmaterialet.",
          options: [
            "Den kan inte identifiera egenskaper som inte finns representerade i mätmaterialet.",
            "Den kan aldrig hitta statistiska samband.",
            "Den kräver alltid identiska tvillingar.",
            "Den mäter endast motivation.",
          ],
        },
        {
          id: "c5-6",
          p: 0,
          prompt: "Beskriv Big Five, forskningsgrunden och begränsningarna.",
          answer:
            "Nämn fem drag och deras motsatser. Förklara faktoranalys och kontinuerliga dimensioner. Drag är relativt stabila och återfinns i olika kulturer, men förutsäger inte ensamma beteende. Mätmetod och urval begränsar tolkningen.",
          options: [],
        },
        {
          id: "c5-7",
          p: 0,
          prompt: "Vilka fem dimensioner ingår i femfaktormodellen?",
          answer:
            "Neuroticism, extraversion, vänlighet, samvetsgrannhet och öppenhet.",
          options: [
            "Neuroticism, extraversion, vänlighet, samvetsgrannhet och öppenhet.",
            "Självbild, identitet, temperament, motivation och intelligens.",
            "Konformitet, lydnad, altruism, empati och stigma.",
            "Minnet, språket, perceptionen, uppmärksamheten och tänkandet.",
          ],
        },
      ],
    },
    {
      n: 6,
      title: "Motivation, tolkningar och självförmåga",
      summary:
        "Motiv, mål och tolkningar hjälper oss att förstå varför beteendet varierar. Banduras sociokognitiva teori betonar samspelet mellan individ, miljö och handling. Självförmåga är tilltro till den egna förmågan i en uppgift.",
      questions: [
        {
          id: "c6-0",
          p: 0,
          prompt:
            "En elev förklarar ett dåligt vitsord med att provet var svårt. Vilken typ av attribution är det?",
          answer: "Extern.",
          options: ["Extern.", "Intern.", "Evokativ.", "Narrativ."],
        },
        {
          id: "c6-1",
          p: 0,
          prompt:
            "En elev tror sig kunna förbättra sitt vitsord genom övning. Vad visar det?",
          answer: "Självförmåga och en påverkbar orsakstolkning.",
          options: [
            "Självförmåga och en påverkbar orsakstolkning.",
            "Låg självförmåga och oföränderlig orsak.",
            "Gruppolarisering.",
            "Stigma.",
          ],
        },
        {
          id: "c6-2",
          p: 0,
          prompt: "Vad är det fundamentala attributionsfelet?",
          answer:
            "Att överbetona interna orsaker när man förklarar andras beteende.",
          options: [
            "Att överbetona interna orsaker när man förklarar andras beteende.",
            "Att alltid förklara eget beteende med situationen.",
            "Att mäta fel variabel.",
            "Att anpassa sig till gruppen.",
          ],
        },
        {
          id: "c6-3",
          p: 0,
          prompt: "Vad är kärnan i den sociokognitiva teorin?",
          answer:
            "Situation, individens tolkningar och handling påverkar varandra.",
          options: [
            "Situation, individens tolkningar och handling påverkar varandra.",
            "Enbart arv styr alla handlingar.",
            "Personlighetsdrag är alltid tillräckliga som förklaring.",
            "Tankar har ingen betydelse för beteendet.",
          ],
        },
        {
          id: "c6-4",
          p: 0,
          prompt: "Vad är handlings- och tolkningsstilar?",
          answer: "Individuella psykologiska sätt att hantera situationer.",
          options: [
            "Individuella psykologiska sätt att hantera situationer.",
            "Standardiserade intelligenstest.",
            "Medfödda reflexer utan koppling till tolkningar.",
            "Enbart gruppregler.",
          ],
        },
        {
          id: "c6-5",
          p: 0,
          prompt:
            "Två studerande får samma vitsord men reagerar olika. Förklara med hjälp av Banduras teori.",
          answer:
            "Situationen är densamma men förväntningar, mål, scheman och attributioner skiljer sig. Tolkningar leder till olika känslor och handlingar. Självförmågan påverkar om man försöker igen. Handlingar och respons formar kommande tolkningar.",
          options: [],
        },
        {
          id: "c6-6",
          p: 0,
          prompt: "Vad innebär motivation som en del av personligheten?",
          answer:
            "Behov, intressen och mål som riktar och upprätthåller handlingar.",
          options: [
            "Behov, intressen och mål som riktar och upprätthåller handlingar.",
            "Enbart medfödda reflexer.",
            "Enbart en persons status.",
            "En statistisk korrelation.",
          ],
        },
      ],
    },
    {
      n: 7,
      title: "Identitet och McAdams",
      summary:
        "Identitet är en sammanhängande uppfattning om vem man är och var man hör hemma. McAdams beskriver tre nivåer: drag, mål och tolkningsstilar samt den narrativa livsberättelsen.",
      questions: [
        {
          id: "c7-0",
          p: 0,
          prompt: "Vad skiljer identitet från självbild?",
          answer:
            "Identitet gäller vem jag är och var jag hör hemma; självbild hur jag är.",
          options: [
            "Identitet gäller vem jag är och var jag hör hemma; självbild hur jag är.",
            "Identitet gäller bara utseende; självbild är arv.",
            "De är helt identiska.",
            "Självbild är medfödd reaktivitet.",
          ],
        },
        {
          id: "c7-1",
          p: 0,
          prompt: "I vilken ordning kommer nivåerna i McAdams modell, nedifrån och upp?",
          answer: "Drag → mål och tolkningsstilar → livsberättelse.",
          options: [
            "Drag → mål och tolkningsstilar → livsberättelse.",
            "Livsberättelse → drag → mål.",
            "Mål → livsberättelse → drag.",
            "Intelligens → grupp → temperament.",
          ],
        },
        {
          id: "c7-2",
          p: 0,
          prompt: "Vad betonar det narrativa perspektivet?",
          answer: "Att förena dåtid, nutid och framtid i en livsberättelse.",
          options: [
            "Att förena dåtid, nutid och framtid i en livsberättelse.",
            "Enbart genetiska variationer.",
            "Statistisk faktoranalys.",
            "Enbart fysiologiska reaktioner.",
          ],
        },
        {
          id: "c7-3",
          p: 1,
          prompt: "Vad innebär uppnådd identitet?",
          answer:
            "Efter utforskande har individen funnit en relativt stabil bild av sig själv och sin plats.",
          options: [
            "Efter utforskande har individen funnit en relativt stabil bild av sig själv och sin plats.",
            "Identiteten är helt fastställd vid födseln.",
            "Man har slutat ha några mål.",
            "Man tillhör ingen grupp.",
          ],
        },
        {
          id: "c7-4",
          p: 2,
          prompt:
            "Positiva livsberättelser samvarierar med välbefinnande. Vad kan man dra för slutsats?",
          answer:
            "Ett samband finns, men korrelationen avgör inte orsaksriktningen.",
          options: [
            "Ett samband finns, men korrelationen avgör inte orsaksriktningen.",
            "Positiva berättelser bevisades alltid orsaka välbefinnande.",
            "Välbefinnande kan aldrig påverka berättelser.",
            "Studien bevisar att miljö saknar betydelse.",
          ],
        },
        {
          id: "c7-5",
          p: 0,
          prompt: "Förklara McAdams personlighetshus med ett fiktivt exempel.",
          answer:
            "Grunden: relativt stabila drag med biologisk och miljömässig bakgrund. Mellannivån: mål, motiv och tolkningar. Översta nivån: narrativ identitet som förenar dåtid, nutid och framtid. Exempel: en nyfiken ung person strävar efter en forskarkarriär och införlivar erfarenheter i sin livsberättelse.",
          options: [],
        },
      ],
    },
    {
      n: 8,
      title: "Intelligens",
      summary:
        "Intelligens omfattar lärande, slutledning och problemlösning. G-faktorn beskriver generell förmåga. Flytande intelligens gäller nya problem och kristalliserad intelligens samlade kunskaper. IQ är ett normrelaterat mått.",
      questions: [
        {
          id: "c8-0",
          p: 1,
          prompt: "Vad beskriver flytande intelligens?",
          answer: "Att lösa ett nytt problem utan färdig lösningsmodell.",
          options: [
            "Att lösa ett nytt problem utan färdig lösningsmodell.",
            "Att återge inlärda fakta.",
            "Att identifiera sin ingrupp.",
            "Att följa en auktoritet.",
          ],
        },
        {
          id: "c8-1",
          p: 1,
          prompt: "Vad är g-faktorn?",
          answer:
            "En generell intelligensfaktor som hänger samman med prestation i flera kognitiva uppgifter.",
          options: [
            "En generell intelligensfaktor som hänger samman med prestation i flera kognitiva uppgifter.",
            "En särskild musikalisk färdighet.",
            "Ett personlighetsdrag.",
            "Ett värde i Schwartz modell.",
          ],
        },
        {
          id: "c8-2",
          p: 1,
          prompt: "Vad beskriver en intelligensprofil från WAIS?",
          answer: "Prestationer inom testets olika delområden.",
          options: [
            "Prestationer inom testets olika delområden.",
            "En persons moraliska värde.",
            "Samtliga personlighetsdrag.",
            "Enbart kreativitet.",
          ],
        },
        {
          id: "c8-3",
          p: 1,
          prompt:
            "Vad är medelvärdet på en normalfördelad IQ-skala med standardavvikelsen 15, och inom vilket intervall ligger cirka 68 procent av resultaten?",
          answer: "100 och 85–115.",
          options: [
            "100 och 85–115.",
            "100 och 55–145.",
            "85 och 70–100.",
            "115 och 100–130.",
          ],
        },
        {
          id: "c8-4",
          p: 1,
          prompt:
            "Varför ger ett intelligenstest inte en fullständig bild av intelligens?",
          answer:
            "Vakenhet, motivation, urvalet av uppgifter och kultur påverkar tolkningen.",
          options: [
            "Vakenhet, motivation, urvalet av uppgifter och kultur påverkar tolkningen.",
            "Testet påverkas aldrig av situationen.",
            "Testet mäter alla mänskliga förmågor fullständigt.",
            "IQ är samma sak som personlighet.",
          ],
        },
        {
          id: "c8-5",
          p: 1,
          prompt: "Vad skiljer visdom från intelligens?",
          answer:
            "Visdom betonar djup förståelse grundad på kunskap och erfarenhet.",
          options: [
            "Visdom betonar djup förståelse grundad på kunskap och erfarenhet.",
            "Visdom är exakt samma sak som IQ.",
            "Visdom är en medfödd reflex.",
            "Visdom gäller endast arbetsminne.",
          ],
        },
        {
          id: "c8-6",
          p: 1,
          prompt: "Bedöm intelligenstestens nytta och begränsningar.",
          answer:
            "Definiera intelligens, g-faktorn, flytande och kristalliserad intelligens. Beskriv WAIS, IQ som jämförelsemått och normalfördelning. Nytta: bedömning av stödbehov och neuropsykologi. Begränsningar: motivation, vakenhet, kultur, begränsad täckning av kreativitet och sociala färdigheter. En människas värde avgörs inte av testpoäng.",
          options: [],
        },
        {
          id: "c8-7",
          p: 0,
          prompt: "Vad innebär intelligens inom psykologin?",
          answer:
            "Psykisk förmåga att resonera, lära sig, planera och lösa problem.",
          options: [
            "Psykisk förmåga att resonera, lära sig, planera och lösa problem.",
            "Enbart mängden memoriserade fakta.",
            "Enbart social status.",
            "Förmågan att anpassa sig till grupptryck.",
          ],
        },
        {
          id: "c8-8",
          p: 1,
          prompt: "Vad är kristalliserad intelligens?",
          answer:
            "Kunskaper och färdigheter som samlats under livet och kan tillämpas.",
          options: [
            "Kunskaper och färdigheter som samlats under livet och kan tillämpas.",
            "Enbart snabb problemlösning utan tidigare kunskap.",
            "En persons självkänsla.",
            "En fysiologisk reflex.",
          ],
        },
        {
          id: "c8-9",
          p: 1,
          prompt: "Vilka tre dimensioner ingår i Sternbergs modell?",
          answer: "Analytisk, kreativ och praktisk intelligens.",
          options: [
            "Analytisk, kreativ och praktisk intelligens.",
            "Social, genetisk och emotionell intelligens.",
            "Flytande, kristalliserad och moralisk intelligens.",
            "Verbal, visuell och motorisk intelligens.",
          ],
        },
      ],
    },
    {
      n: 9,
      title: "Kreativitet",
      summary:
        "Kreativitet innebär nya och användbara idéer. Divergent tänkande skapar alternativ; konvergent tänkande utvärderar dem. Motivation, expertis och en trygg miljö kan stödja kreativitet.",
      questions: [
        {
          id: "c9-0",
          p: 2,
          prompt:
            "Hitta på så många användningsområden som möjligt för en tom låda. Vad tränas?",
          answer: "Divergent tänkande.",
          options: [
            "Divergent tänkande.",
            "Konvergent tänkande.",
            "Konformitet.",
            "Betingning.",
          ],
        },
        {
          id: "c9-1",
          p: 2,
          prompt: "Vad är konvergent tänkande?",
          answer: "Att söka den mest lämpliga eller enda rätta lösningen.",
          options: [
            "Att söka den mest lämpliga eller enda rätta lösningen.",
            "Att skapa så många alternativ som möjligt.",
            "Att bara lita på gruppens svar.",
            "Att memorera en livsberättelse.",
          ],
        },
        {
          id: "c9-2",
          p: 2,
          prompt:
            "Hur kan analytiskt och intuitivt tänkande stödja kreativitet?",
          answer:
            "Medveten utvärdering och intuitiva insikter kompletterar varandra.",
          options: [
            "Medveten utvärdering och intuitiva insikter kompletterar varandra.",
            "De utesluter alltid varandra.",
            "Bara intuition kan leda till nya idéer.",
            "Analys förhindrar alltid kreativitet.",
          ],
        },
        {
          id: "c9-3",
          p: 2,
          prompt: "Varför kan expertis ibland begränsa kreativitet?",
          answer: "Invanda tankemönster kan försvåra nya perspektiv.",
          options: [
            "Invanda tankemönster kan försvåra nya perspektiv.",
            "Experter saknar alltid motivation.",
            "Kunskap gör nya idéer omöjliga.",
            "Kreativitet kräver att man saknar erfarenhet.",
          ],
        },
        {
          id: "c9-4",
          p: 2,
          prompt: "Vad stödjer kreativitet?",
          answer:
            "Inre motivation, övning, experimenterande och ett uppmuntrande klimat.",
          options: [
            "Inre motivation, övning, experimenterande och ett uppmuntrande klimat.",
            "Ständig tidspress och rädsla för fel.",
            "Endast en tillåten idé.",
            "Fullständig avsaknad av kunskap.",
          ],
        },
        {
          id: "c9-5",
          p: 2,
          prompt: "Förklara hur kreativitet kan stödjas i skolan.",
          answer:
            "Definiera kreativitet. Förena divergent idéskapande och konvergent utvärdering, inre motivation, expertis och tryggt experimenterande. Beakta öppenhet, tolerans för osäkerhet, rimliga mål och negativa effekter av tidspress och prestationskrav.",
          options: [],
        },
      ],
    },
    {
      n: 10,
      title: "Grupper och gruppdynamik",
      summary:
        "Fyra gruppformer är intimgrupp, uppgiftsorienterad grupp, social kategori och folkmassa. Social identitet, normer, roller, sammanhållning och ledarskap formar gruppens handlingar.",
      questions: [
        {
          id: "c10-0",
          p: 0,
          prompt: "Vad är en uppgiftsorienterad grupp?",
          answer: "Ett projektteam med en gemensam uppgift.",
          options: [
            "Ett projektteam med en gemensam uppgift.",
            "En tillfällig samling människor i en hiss utan gemensam uppgift.",
            "En hel ålderskategori utan samspel.",
            "En genetisk population.",
          ],
        },
        {
          id: "c10-1",
          p: 0,
          prompt:
            "Varför gynnas den egna gruppen enligt teorin om social identitet?",
          answer:
            "Positiv grupptillhörighet stärker självbilden och gruppskillnader betonas.",
          options: [
            "Positiv grupptillhörighet stärker självbilden och gruppskillnader betonas.",
            "Alla grupper är objektivt bättre än utgrupperna.",
            "Gruppmedlemmar saknar personlig identitet.",
            "Gynnandet är alltid medvetet och avsiktligt.",
          ],
        },
        {
          id: "c10-2",
          p: 0,
          prompt: "Vad beskriver kohesion?",
          answer: "Gruppens sammanhållning och gemenskap.",
          options: [
            "Gruppens sammanhållning och gemenskap.",
            "Gruppens formella statusordning.",
            "Gruppens genomsnittliga IQ.",
            "Enskildas reaktivitet.",
          ],
        },
        {
          id: "c10-3",
          p: 0,
          prompt: "Vad är transaktivt minne?",
          answer: "Kunskap om vem i gruppen som vet eller kan vad.",
          options: [
            "Kunskap om vem i gruppen som vet eller kan vad.",
            "En persons minne av sin barndom.",
            "Minnesförlust i en grupp.",
            "En databas utan samarbete.",
          ],
        },
        {
          id: "c10-4",
          p: 0,
          prompt: "En ledare diskuterar och samarbetar jämlikt. Vilken stil?",
          answer: "Demokratisk.",
          options: ["Demokratisk.", "Auktoritär.", "Låt-gå-stil.", "Hämmad."],
        },
        {
          id: "c10-5",
          p: 0,
          prompt: "Vad kan minska polarisering?",
          answer:
            "Klargörande av faktiska åsiktsskillnader, dialog och empati.",
          options: [
            "Klargörande av faktiska åsiktsskillnader, dialog och empati.",
            "Överdrift av motståndarens åsikter.",
            "Att förbjuda all kontakt mellan grupper.",
            "Att alltid stärka motsättningar.",
          ],
        },
        {
          id: "c10-6",
          p: 0,
          prompt: "Vad är synergi?",
          answer:
            "Samarbetets resultat överstiger summan av de enskilda insatserna.",
          options: [
            "Samarbetets resultat överstiger summan av de enskilda insatserna.",
            "Alla arbetar utan kontakt.",
            "Gruppens prestation är alltid sämre än individernas.",
            "Gruppen delar bara samma ålder.",
          ],
        },
        {
          id: "c10-7",
          p: 0,
          prompt:
            "Jämför fyra gruppformer och förklara vad som stödjer en grupps framgång.",
          answer:
            "Intimgrupp: långvarig och nära. Uppgiftsorienterad grupp: gemensam uppgift. Social kategori: gemensam klassificering, litet samspel. Folkmassa: lös och kortvarig sammanslutning. Framgång stöds av gemensamma mål, kohesion, ledarskap, kompetens, synergi och miljö.",
          options: [],
        },
        {
          id: "c10-8",
          p: 0,
          prompt: "Vad innebär gruppdynamik?",
          answer: "Gruppmedlemmarnas fortlöpande samspel.",
          options: [
            "Gruppmedlemmarnas fortlöpande samspel.",
            "Gruppens genomsnittliga vikt.",
            "En individs ärftlighet.",
            "Ett oföränderligt ledarskap.",
          ],
        },
        {
          id: "c10-9",
          p: 0,
          prompt: "Vad är kollektiv intelligens?",
          answer:
            "Gemensam kunskap och intellektuell förmåga som uppstår i gruppen.",
          options: [
            "Gemensam kunskap och intellektuell förmåga som uppstår i gruppen.",
            "Enbart den smartaste medlemmens IQ.",
            "Gruppens antal medlemmar.",
            "En medfödd reflex.",
          ],
        },
        {
          id: "c10-10",
          p: 1,
          prompt: "Vad kan ett normbrott leda till?",
          answer: "En sanktion, exempelvis gruppens ogillande.",
          options: [
            "En sanktion, exempelvis gruppens ogillande.",
            "Automatiskt högre status i alla grupper.",
            "En genetisk förändring.",
            "Alltid större kohesion.",
          ],
        },
      ],
    },
    {
      n: 11,
      title: "Situationer och kollektivt beteende",
      summary:
        "Konformitet gäller grupptryck; lydnad gäller auktoriteter. Åskådareffekten kan förklaras av ansvarsspridning. Altruism är osjälviskt hjälpande. Situationen påverkar beteendet.",
      questions: [
        {
          id: "c11-0",
          p: 0,
          prompt: "Vad skiljer konformitet från lydnad?",
          answer:
            "Konformitet gäller anpassning till gruppen, lydnad order från en auktoritet.",
          options: [
            "Konformitet gäller anpassning till gruppen, lydnad order från en auktoritet.",
            "Konformitet gäller auktoriteter, lydnad gruppens åsikter.",
            "Båda är endast personlighetsdrag.",
            "Båda betyder altruism.",
          ],
        },
        {
          id: "c11-1",
          p: 0,
          prompt: "Vad undersökte Aschs linjeexperiment?",
          answer: "Anpassning till en grupps felaktiga majoritetssvar.",
          options: [
            "Anpassning till en grupps felaktiga majoritetssvar.",
            "Långtidsminne.",
            "Ärftlighet.",
            "Lydnad inför en myndighets order.",
          ],
        },
        {
          id: "c11-2",
          p: 0,
          prompt: "Vad kan förklara åskådareffekten?",
          answer: "Ansvaret sprids mellan flera närvarande.",
          options: [
            "Ansvaret sprids mellan flera närvarande.",
            "Alla människor är alltid själviska.",
            "Högre IQ hos varje åskådare.",
            "Att alla åskådare har samma temperament.",
          ],
        },
        {
          id: "c11-3",
          p: 0,
          prompt: "Vad beskriver altruism?",
          answer: "Att hjälpa en annan osjälviskt.",
          options: [
            "Att hjälpa en annan osjälviskt.",
            "Att alltid söka en personlig belöning.",
            "Att följa auktoriteter.",
            "Att undvika alla sociala kontakter.",
          ],
        },
        {
          id: "c11-4",
          p: 0,
          prompt: "Vilken masshändelse präglas av glädje?",
          answer: "Karneval.",
          options: ["Karneval.", "Panik.", "Upplopp.", "Kollektiv konflikt."],
        },
        {
          id: "c11-5",
          p: 2,
          prompt:
            "Varför kan hjälpande i verkliga situationer avvika från laboratorieresultat?",
          answer:
            "Den verkliga situationen och hjälpbehovet kan påverka beteendet på andra sätt.",
          options: [
            "Den verkliga situationen och hjälpbehovet kan påverka beteendet på andra sätt.",
            "Laboratoriestudier är alltid felaktiga.",
            "I verkligheten påverkar andra människor aldrig beteendet.",
            "Alla situationer är exakt likadana.",
          ],
        },
        {
          id: "c11-6",
          p: 0,
          prompt: "Jämför Aschs och Milgrams experiment och bedöm betydelsen.",
          answer:
            "Asch: majoritetstryck vid linjebedömning. Milgram: auktoritetens påverkan på lydnad. Förklara begreppen, situationsfaktorer och individuell variation. Bedöm generaliserbarhet och etiska problem i Milgrams upplägg.",
          options: [],
        },
        {
          id: "c11-7",
          p: 0,
          prompt: "Vad studerade Milgram?",
          answer: "Lydnad under auktoritetens påtryckningar.",
          options: [
            "Lydnad under auktoritetens påtryckningar.",
            "Kreativitet.",
            "Ärftlighet hos tvillingar.",
            "Ansiktsigenkänning.",
          ],
        },
      ],
    },
    {
      n: 12,
      title: "Kultur, normer och värden",
      summary:
        "Kultur och individ påverkar varandra dynamiskt. Socialisation förmedlar normer och värden. Hofstede beskrev kulturella dimensioner, Schwartz universella värden. Gruppmedelvärden får inte användas som säkra individbeskrivningar.",
      questions: [
        {
          id: "c12-0",
          p: 1,
          prompt: "Vad är socialisation?",
          answer:
            "Att tillägna sig gemenskapens värden, normer och föreställningar.",
          options: [
            "Att tillägna sig gemenskapens värden, normer och föreställningar.",
            "Att endast lära sig ett språk i vuxen ålder.",
            "Att förändra sin arvsmassa.",
            "Att mäta gruppens IQ.",
          ],
        },
        {
          id: "c12-1",
          p: 1,
          prompt: "Vad är maktdistans?",
          answer:
            "I vilken grad en ojämlik maktfördelning och hierarkier accepteras i en kultur.",
          options: [
            "I vilken grad en ojämlik maktfördelning och hierarkier accepteras i en kultur.",
            "Fysiskt avstånd mellan chefen och anställda.",
            "En persons intelligenskvot.",
            "En typ av betingning.",
          ],
        },
        {
          id: "c12-2",
          p: 1,
          prompt: "Vad beskriver en kollektivistisk kultur?",
          answer: "Betoning av gemenskap och gruppens gemensamma intresse.",
          options: [
            "Betoning av gemenskap och gruppens gemensamma intresse.",
            "Endast individens oberoende.",
            "Avsaknad av normer.",
            "Att alla personer har identiska värderingar.",
          ],
        },
        {
          id: "c12-3",
          p: 1,
          prompt: "Vad är en norm?",
          answer: "En skriven eller oskriven beteenderegel i en grupp.",
          options: [
            "En skriven eller oskriven beteenderegel i en grupp.",
            "En genetisk egenskap.",
            "Ett intelligenstest.",
            "En statistisk mätmetod.",
          ],
        },
        {
          id: "c12-4",
          p: 1,
          prompt:
            "Till vilken dimension hos Schwartz hör universalism och välvilja?",
          answer: "Självöverskridande.",
          options: [
            "Självöverskridande.",
            "Självförstärkning.",
            "Osäkerhetsundvikande.",
            "Maktdistans.",
          ],
        },
        {
          id: "c12-5",
          p: 2,
          prompt:
            "Vad begränsar generaliseringen av Hofstedes ursprungliga studie?",
          answer:
            "Materialet byggde på anställda i ett enda internationellt företag.",
          options: [
            "Materialet byggde på anställda i ett enda internationellt företag.",
            "Inga deltagare svarade på formulär.",
            "Studien innehöll inte kulturjämförelser.",
            "Alla kulturer undersöktes med exakt representativa urval.",
          ],
        },
        {
          id: "c12-6",
          p: 1,
          prompt: "Förklara kulturens påverkan på individens handlande.",
          answer:
            "Definiera kultur och socialisation. Beskriv normer och värden samt individens påverkan på kulturen. Ge exempel på individualism, kollektivism och maktdistans. Bedöm generaliserbarhet och undvik generaliseringar om individer.",
          options: [],
        },
        {
          id: "c12-7",
          p: 1,
          prompt: "Vad är ett värde?",
          answer: "Ett mål eller handlingssätt som anses önskvärt.",
          options: [
            "Ett mål eller handlingssätt som anses önskvärt.",
            "Ett resultat på ett intelligenstest.",
            "En enskild ofrivillig reflex.",
            "En forskningsansats.",
          ],
        },
      ],
    },
    {
      n: 13,
      title: "Social perception och stereotyper",
      summary:
        "Första intryck och scheman styr informationssökning. Haloeffekt, stigma och stereotyper påverkar bedömningar. Förväntningar kan bli självuppfyllande.",
      questions: [
        {
          id: "c13-0",
          p: 0,
          prompt:
            "En elegant person antas också vara intelligent och vänlig. Vilket fenomen?",
          answer: "Haloeffekten.",
          options: [
            "Haloeffekten.",
            "Stigma.",
            "Ansvarsspridning.",
            "Konformitet.",
          ],
        },
        {
          id: "c13-1",
          p: 0,
          prompt:
            "En person får lägre social status efter att ha stämplats och förknippats med negativa stereotyper. Vad kallas det?",
          answer: "Stigma.",
          options: [
            "Stigma.",
            "Haloeffekten.",
            "Proaktivt samspel.",
            "Altruism.",
          ],
        },
        {
          id: "c13-2",
          p: 0,
          prompt: "Vad är en stereotyp?",
          answer:
            "En generalisering om en grupp som bortser från individuella skillnader.",
          options: [
            "En generalisering om en grupp som bortser från individuella skillnader.",
            "Enbart en negativ handling.",
            "Ett objektivt testresultat om varje individ.",
            "Alltid en negativ känsla.",
          ],
        },
        {
          id: "c13-3",
          p: 1,
          prompt: "Vilka dimensioner ingår i Fiskes stereotypinnehållsmodell?",
          answer: "Värme och kompetens.",
          options: [
            "Värme och kompetens.",
            "Makt och rikedom.",
            "Arv och miljö.",
            "Intelligens och minne.",
          ],
        },
        {
          id: "c13-4",
          p: 1,
          prompt: "Vad är en självuppfyllande profetia?",
          answer:
            "En förväntning påverkar beteendet så att den lättare förverkligas.",
          options: [
            "En förväntning påverkar beteendet så att den lättare förverkligas.",
            "En förutsägelse som alltid är korrekt oberoende av handling.",
            "En genetisk förändring.",
            "Ett intelligenstest.",
          ],
        },
        {
          id: "c13-5",
          p: 2,
          prompt: "Vad innebär accentueringsprincipen?",
          answer:
            "Likheter inom grupper och skillnader mellan grupper överdrivs.",
          options: [
            "Likheter inom grupper och skillnader mellan grupper överdrivs.",
            "Alla skillnader mellan grupper försvinner.",
            "Individen slutar kategorisera.",
            "Gruppens normer blir alltid identiska.",
          ],
        },
        {
          id: "c13-6",
          p: 1,
          prompt:
            "Förklara hur ett första intryck och en stereotyp kan förstärka sig själva.",
          answer:
            "Första intrycket skapar ett schema som styr perceptionscykeln. Stereotyper styr tolkningar och selektiv uppmärksamhet. Förväntningar kan påverka samspel och beteende. Nämn stigma eller haloeffekt och ge exempel på hur antagandet kan ifrågasättas.",
          options: [],
        },
      ],
    },
    {
      n: 14,
      title: "Fördomar och diskriminering",
      summary:
        "Stereotyp är en generalisering; fördom är en negativ attityd; diskriminering är ojämlik behandling. Socialisation, gruppidentitet, konkurrens och normer kan påverka. Positiva kontakter och likabehandling kan minska fördomar.",
      questions: [
        {
          id: "c14-0",
          p: 0,
          prompt: "Vad skiljer en fördom från diskriminering?",
          answer:
            "Fördom är en negativ attityd; diskriminering är ojämlik behandling.",
          options: [
            "Fördom är en negativ attityd; diskriminering är ojämlik behandling.",
            "Fördom är handling, diskriminering en tanke.",
            "Båda betyder en neutral kategorisering.",
            "Fördomar leder alltid till diskriminering.",
          ],
        },
        {
          id: "c14-1",
          p: 1,
          prompt: "Hur kan fördomar läras genom socialisation?",
          answer:
            "Genom att observera och tillägna sig andras attityder och beteenden.",
          options: [
            "Genom att observera och tillägna sig andras attityder och beteenden.",
            "Genom att alla fördomar är medfödda.",
            "Genom att sociala normer aldrig påverkar.",
            "Enbart genom intelligenstest.",
          ],
        },
        {
          id: "c14-2",
          p: 1,
          prompt: "Vad innebär kontakthypotesen?",
          answer: "Positiva möten mellan grupper kan förbättra relationerna.",
          options: [
            "Positiva möten mellan grupper kan förbättra relationerna.",
            "All kontakt mellan grupper ökar konflikter.",
            "Kontakt saknar alltid betydelse.",
            "Endast konkurrens skapar goda relationer.",
          ],
        },
        {
          id: "c14-3",
          p: 2,
          prompt: "Vad beskriver symbolisk rasism?",
          answer:
            "Negativa attityder till svarta amerikaner uttrycks genom påståenden om exempelvis arbetsmoral och individuellt ansvar.",
          options: [
            "Negativa attityder till svarta amerikaner uttrycks genom påståenden om exempelvis arbetsmoral och individuellt ansvar.",
            "Alla kulturella symboler är rasistiska.",
            "Öppet stöd för likabehandling.",
            "En neutral gruppindelning.",
          ],
        },
        {
          id: "c14-4",
          p: 1,
          prompt: "Vad kan öka fördomar mellan grupper?",
          answer:
            "Upplevd konkurrens om knappa resurser och gynnande av ingruppen.",
          options: [
            "Upplevd konkurrens om knappa resurser och gynnande av ingruppen.",
            "Gemensamma mål under goda samarbetsvillkor.",
            "Saklig information om individer.",
            "Empati och positiva kontakter.",
          ],
        },
        {
          id: "c14-5",
          p: 1,
          prompt:
            "Förklara hur fördomar uppstår, vilka följder de får och hur de kan minskas.",
          answer:
            "Skilj mellan stereotyp, fördom och diskriminering. Beakta kognitiva, känslomässiga och beteendemässiga aspekter, socialisation och social identitet. Följder är ojämlikhet och sämre välbefinnande. Åtgärder: förändrade normer, empati, individuell bedömning och positiv kontakt.",
          options: [],
        },
        {
          id: "c14-6",
          p: 1,
          prompt: "Vad är kärnan i teorin om realistisk gruppkonflikt?",
          answer:
            "Konkurrens om knappa resurser kan skapa konflikter mellan grupper.",
          options: [
            "Konkurrens om knappa resurser kan skapa konflikter mellan grupper.",
            "Konflikter beror alltid enbart på temperament.",
            "Gruppers mål saknar betydelse.",
            "Alla grupper konkurrerar oavsett resurser.",
          ],
        },
        {
          id: "c14-7",
          p: 1,
          prompt: "Vad betyder relativ deprivation?",
          answer: "Upplevelse av att ha det sämre ställt jämfört med andra.",
          options: [
            "Upplevelse av att ha det sämre ställt jämfört med andra.",
            "Enbart absolut fattigdom.",
            "Medfödd reaktivitet.",
            "En positiv attityd till en utgrupp.",
          ],
        },
        {
          id: "c14-8",
          p: 1,
          prompt: "Vad är grundtanken i hotteorin?",
          answer:
            "Upplevda hot mot den egna gruppens ställning, trygghet eller kultur kan öka fördomar.",
          options: [
            "Upplevda hot mot den egna gruppens ställning, trygghet eller kultur kan öka fördomar.",
            "Fördomar uppstår bara om hotet är objektivt bevisat.",
            "Hot påverkar aldrig attityder.",
            "Alla gruppmedlemmar har samma åsikter.",
          ],
        },
      ],
    },
    {
      n: 15,
      title: "Attityder och kognitiv dissonans",
      summary:
        "Attityder är relativt stabila förhållningssätt. De formas genom socialisation och exponering. Analytisk övertalning kan ge varaktigare förändring. Kognitiv dissonans är obehagliga motsägelser mellan tankar och handlingar.",
      questions: [
        {
          id: "c15-0",
          p: 1,
          prompt: "Vad är exponeringseffekten (mere exposure)?",
          answer: "Upprepad exponering kan öka gillandet av ett objekt.",
          options: [
            "Upprepad exponering kan öka gillandet av ett objekt.",
            "Alla upprepningar leder till avsky.",
            "Attityder kan inte förändras.",
            "Fysisk exponering bestämmer alltid intelligens.",
          ],
        },
        {
          id: "c15-1",
          p: 1,
          prompt: "Vad menas med Festingers kognitiva dissonans?",
          answer:
            "En obehaglig motsägelse mellan tankar, attityder eller handlingar.",
          options: [
            "En obehaglig motsägelse mellan tankar, attityder eller handlingar.",
            "Samstämmighet mellan alla värden och handlingar.",
            "En typ av temperament.",
            "Gruppens gemensamma minne.",
          ],
        },
        {
          id: "c15-2",
          p: 1,
          prompt:
            "En miljömedveten person flyger ofta och säger att det egna flygandet saknar betydelse. Vad kan ske?",
          answer:
            "Personen kan minska dissonansen genom att förändra sin tolkning.",
          options: [
            "Personen kan minska dissonansen genom att förändra sin tolkning.",
            "Personen har automatiskt förändrat sitt faktiska beteende.",
            "Personen utövar transaktivt minne.",
            "Personen har standardiserat ett test.",
          ],
        },
        {
          id: "c15-3",
          p: 1,
          prompt:
            "Vilken typ av bearbetning av argument ger ofta en mer varaktig attitydförändring?",
          answer: "Analytisk och kritisk granskning av argument.",
          options: [
            "Analytisk och kritisk granskning av argument.",
            "Enbart en tillfällig positiv känsla.",
            "Att okritiskt följa en ny expert varje dag.",
            "Att undvika alla argument.",
          ],
        },
        {
          id: "c15-4",
          p: 1,
          prompt: "Varför motsvarar beteendet inte alltid attityden?",
          answer:
            "Situation, normer och praktiska möjligheter kan hindra handlingen.",
          options: [
            "Situation, normer och praktiska möjligheter kan hindra handlingen.",
            "Attityder påverkar aldrig beteende.",
            "Alla handlingar är genetiskt bestämda.",
            "Alla som har en attityd agerar alltid enligt den.",
          ],
        },
        {
          id: "c15-5",
          p: 1,
          prompt:
            "Förklara hur attityder bildas, förändras och kan stå i konflikt med handlingar.",
          answer:
            "Definiera attityd. Beskriv socialisation, exponering, grupppåverkan och analytisk respektive intuitiv övertalning. Ge exempel på kognitiv dissonans och minst två sätt att minska den. Beakta situationella hinder för handling.",
          options: [],
        },
        {
          id: "c15-6",
          p: 1,
          prompt: "Vad är en attityd?",
          answer:
            "Ett relativt stabilt positivt eller negativt förhållningssätt till ett betydelsefullt objekt.",
          options: [
            "Ett relativt stabilt positivt eller negativt förhållningssätt till ett betydelsefullt objekt.",
            "Enbart ett tillfälligt fysiologiskt tillstånd.",
            "En medfödd genvariant.",
            "En statistisk metod.",
          ],
        },
      ],
    },
    {
      n: 16,
      title: "Socialitetens neurobiologiska grund",
      summary:
        "Social neurovetenskap studerar socialt beteende med hjärnforskningsmetoder. Spegelneuron, mentalisering och bearbetning av ansikten bidrar till förståelsen av samspel. Tvåpersonsstudier undersöker ömsesidig interaktion.",
      questions: [
        {
          id: "c16-0",
          p: 1,
          prompt: "Vad är mentalisering (theory of mind)?",
          answer:
            "Förståelse för att andra har egna tankar, övertygelser och avsikter.",
          options: [
            "Förståelse för att andra har egna tankar, övertygelser och avsikter.",
            "Förmåga att läsa tankar direkt.",
            "Förmåga att endast känna igen ansikten.",
            "Ett mått på gruppens sammanhållning.",
          ],
        },
        {
          id: "c16-1",
          p: 0,
          prompt: "När kan ett spegelneuron aktiveras?",
          answer:
            "När individen utför en målinriktad rörelse eller ser en motsvarande rörelse.",
          options: [
            "När individen utför en målinriktad rörelse eller ser en motsvarande rörelse.",
            "Enbart när individen sover.",
            "Endast vid ett intelligenstest.",
            "Bara när två personer har identiska känslor.",
          ],
        },
        {
          id: "c16-2",
          p: 1,
          prompt: "Vad är prosopagnosi?",
          answer: "Svårighet att känna igen ansikten.",
          options: [
            "Svårighet att känna igen ansikten.",
            "Oförmåga att höra ljud.",
            "Oförmåga att förstå alla ord.",
            "Förlust av alla minnen.",
          ],
        },
        {
          id: "c16-3",
          p: 0,
          prompt: "Vad kännetecknar tvåpersonsneurovetenskap?",
          answer: "Ett samspelande par och bådas hjärnaktivitet undersöks.",
          options: [
            "Ett samspelande par och bådas hjärnaktivitet undersöks.",
            "En ensam deltagare tittar på foton.",
            "Enbart genetiska släktskap undersöks.",
            "Endast ett formulär om personlighet används.",
          ],
        },
        {
          id: "c16-4",
          p: 0,
          prompt: "Vad studerar social neurovetenskap?",
          answer:
            "Socialt beteende och informationsbearbetning med hjärnforskningsmetoder.",
          options: [
            "Socialt beteende och informationsbearbetning med hjärnforskningsmetoder.",
            "Enbart hjärnans storlek.",
            "Enbart politiska opinionsmätningar.",
            "Enbart personlighetsdrag i frågeformulär.",
          ],
        },
        {
          id: "c16-5",
          p: 0,
          prompt:
            "Förklara sociala färdigheters neurobiologiska grund och hur den studeras.",
          answer:
            "Beskriv sociala färdigheter, ansikten och kroppsspråk, mentalisering och spegelneuronens möjliga betydelse. Jämför en- och tvåpersonsneurovetenskap. Hjärnaktivitet, lärande och samspel kompletterar varandra; en enskild hjärnregion förklarar inte allt.",
          options: [],
        },
        {
          id: "c16-6",
          p: 0,
          prompt: "Vad studerar enpersonsneurovetenskap?",
          answer: "En deltagares hjärnaktivitet i samband med sociala stimuli.",
          options: [
            "En deltagares hjärnaktivitet i samband med sociala stimuli.",
            "Båda personernas hjärnor i ett samspel.",
            "Enbart gruppens gemensamma kunskap.",
            "Enbart DNA:s struktur.",
          ],
        },
        {
          id: "c16-7",
          p: 1,
          prompt: "Vad föreslår simuleringsmodellen?",
          answer:
            "Neural efterbildning av andras uttryck och handlingar kan bidra till förståelsen av deras tillstånd.",
          options: [
            "Neural efterbildning av andras uttryck och handlingar kan bidra till förståelsen av deras tillstånd.",
            "Att vi med säkerhet kan läsa andras tankar.",
            "Att spegelneuron ensamma förklarar all empati.",
            "Att social förståelse inte beror på hjärnan.",
          ],
        },
      ],
    },
    {
      n: 17,
      title: "Hållbar framtid och klimatpsykologi",
      summary:
        "Normer, konformitet, empati och praktiska förutsättningar kan stödja hållbara val. Klimatpsykologi studerar hinder och möjligheter för handling. Gemensamma intressen kan stå i konflikt med individuella mål.",
      questions: [
        {
          id: "c17-0",
          p: 1,
          prompt: "Vad innebär hållbar utveckling?",
          answer:
            "Utveckling som tillgodoser dagens behov utan att försämra kommande generationers möjligheter att tillgodose sina behov.",
          options: [
            "Utveckling som tillgodoser dagens behov utan att försämra kommande generationers möjligheter att tillgodose sina behov.",
            "Ekonomisk tillväxt oberoende av naturens gränser.",
            "Att endast individens fördel räknas.",
            "Att undvika allt samhälleligt samarbete.",
          ],
        },
        {
          id: "c17-1",
          p: 1,
          prompt: "Hur kan gruppnormer främja miljövänligt beteende?",
          answer:
            "Viktiga gruppmedlemmar föregår med gott exempel och förstärker beteendet.",
          options: [
            "Viktiga gruppmedlemmar föregår med gott exempel och förstärker beteendet.",
            "Normer påverkar aldrig beteende.",
            "Gruppen gör alltid miljöval omöjliga.",
            "Normer är enbart biologiska reflexer.",
          ],
        },
        {
          id: "c17-2",
          p: 2,
          prompt: "Vad är ett socialt dilemma?",
          answer:
            "Individens kortsiktiga intresse står i konflikt med det gemensamma intresset.",
          options: [
            "Individens kortsiktiga intresse står i konflikt med det gemensamma intresset.",
            "Alla har alltid identiska intressen.",
            "Individen kan inte känna empati.",
            "En form av intelligenstest.",
          ],
        },
        {
          id: "c17-3",
          p: 2,
          prompt: "Varför leder oro för miljön inte alltid till handling?",
          answer:
            "Vanor, normer, upplevt avstånd och praktiska hinder kan begränsa handling.",
          options: [
            "Vanor, normer, upplevt avstånd och praktiska hinder kan begränsa handling.",
            "Oro leder alltid direkt till handling.",
            "Miljöhandlingar bestäms enbart av gener.",
            "Kunskap kan aldrig påverka någon handling.",
          ],
        },
        {
          id: "c17-4",
          p: 1,
          prompt: "Hur kan empati främja hållbarhetsmålen?",
          answer:
            "Inlevelse i andras och framtida generationers perspektiv kan motivera handling.",
          options: [
            "Inlevelse i andras och framtida generationers perspektiv kan motivera handling.",
            "Empati gör praktiska möjligheter överflödiga.",
            "Empati förhindrar alltid samarbete.",
            "Empati är endast en statistisk variabel.",
          ],
        },
        {
          id: "c17-5",
          p: 1,
          prompt:
            "Planera en psykologiskt grundad åtgärd för hållbart beteende i skolan.",
          answer:
            "Definiera problemet och målet. Använd synliga normer, konformitet, stärkt självförmåga och minskade praktiska hinder. Förklara gapet mellan attityd och handling, beakta gemensamma intressen och föreslå hur effekten kan undersökas.",
          options: [],
        },
      ],
    },
    {
      n: 18,
      title: "Forskningskunskap, etik och replikation",
      summary:
        "Experiment kan undersöka orsakssamband; korrelation visar statistiska samband. Randomisering, kontroll, etik och replikation stärker forskningens kvalitet. Vetenskaplig kunskap korrigeras fortlöpande.",
      questions: [
        {
          id: "c18-0",
          p: 1,
          prompt:
            "Forskaren ändrar publikens storlek och mäter kastprecision. Vad är den oberoende variabeln?",
          answer: "Publikens storlek.",
          options: [
            "Publikens storlek.",
            "Kastprecisionen.",
            "Deltagarnas resultat.",
            "Korrelationen mellan variablerna.",
          ],
        },
        {
          id: "c18-1",
          p: 2,
          prompt: "Varför fördelas deltagare slumpmässigt i grupper?",
          answer:
            "För att minska effekten av skillnader som fanns redan före experimentet.",
          options: [
            "För att minska effekten av skillnader som fanns redan före experimentet.",
            "För att garantera ett representativt urval i alla fall.",
            "För att undvika att mäta den beroende variabeln.",
            "För att förhindra all variation.",
          ],
        },
        {
          id: "c18-2",
          p: 1,
          prompt: "Vad är en begreppslig replikation?",
          answer: "Samma hypotes prövas med ett annat forskningsupplägg.",
          options: [
            "Samma hypotes prövas med ett annat forskningsupplägg.",
            "Exakt samma upplägg upprepas utan ändring.",
            "En studie görs utan hypotes.",
            "Resultaten ändras för att passa teorin.",
          ],
        },
        {
          id: "c18-3",
          p: 1,
          prompt: "Vad visar replikationskrisen?",
          answer:
            "Resultatens reproducerbarhet behöver undersökas och kunskapen förfinas.",
          options: [
            "Resultatens reproducerbarhet behöver undersökas och kunskapen förfinas.",
            "All psykologi är ovetenskaplig.",
            "Studier behöver aldrig upprepas.",
            "Alla ursprungliga resultat är fel.",
          ],
        },
        {
          id: "c18-4",
          p: 2,
          prompt: "Vad ingår i forskningsetik?",
          answer:
            "Informerat samtycke, bedömning av risker och lämplig återkoppling.",
          options: [
            "Informerat samtycke, bedömning av risker och lämplig återkoppling.",
            "Att deltagare inte får avbryta.",
            "Att resultat förfalskas.",
            "Att risker aldrig bedöms.",
          ],
        },
        {
          id: "c18-5",
          p: 2,
          prompt:
            "Upplevd rättvisa korrelerar med produktivitet. Vad kan man dra för slutsats?",
          answer:
            "Variablerna har ett samband, men orsakssambandets riktning är oklar.",
          options: [
            "Variablerna har ett samband, men orsakssambandets riktning är oklar.",
            "Rättvisa är bevisligen den enda orsaken till produktivitet.",
            "Produktivitet orsakar alltid rättvisa.",
            "En tredje variabel kan inte påverka sambandet.",
          ],
        },
        {
          id: "c18-6",
          p: 2,
          prompt: "Planera ett etiskt experiment om grupptryck.",
          answer:
            "Ange hypotes, operationalisera grupptryck och beteende, definiera oberoende och beroende variabel. Slumpfördela deltagare, kontrollera villkor, inhämta samtycke och bedöm risker. Diskutera generaliserbarhet, replikation och återkoppling.",
          options: [],
        },
        {
          id: "c18-7",
          p: 1,
          prompt: "Vad är en direkt replikation?",
          answer: "Att upprepa studien på ett sätt som ligger så nära originalet som möjligt.",
          options: [
            "Att upprepa studien på ett sätt som ligger så nära originalet som möjligt.",
            "Att pröva en helt annan hypotes.",
            "Att ersätta samtliga metoder med nya.",
            "Att bara läsa den ursprungliga rapporten.",
          ],
        },
      ],
    },
  ],
  teacher: [
    {
      id: "t0",
      chapter: "1",
      p: 0,
      prompt: "Vad skiljer temperament från personlighet?",
      answer:
        "Temperament är en medfödd grund för hur man reagerar; personlighet är en bredare, relativt stabil psykisk helhet.",
      options: [
        "Temperament är en medfödd grund för hur man reagerar; personlighet är en bredare, relativt stabil psykisk helhet.",
        "Personlighet är medfödd reaktion och temperament helt inlärt.",
        "De är identiska.",
        "Temperament är självbild.",
      ],
    },
    {
      id: "t1",
      chapter: "1",
      p: 0,
      prompt: "”Jag är en person skild från andra.” Vad beskriver det?",
      answer: "Jaget.",
      options: ["Jaget.", "Självbilden.", "Intelligensen.", "Temperamentet."],
    },
    {
      id: "t2",
      chapter: "1",
      p: 0,
      prompt: "”Jag är lugn, blyg och bra på matematik.” Vad beskriver det?",
      answer: "Självbilden.",
      options: ["Självbilden.", "Jaget.", "Socialisation.", "Gruppdynamik."],
    },
    {
      id: "t3",
      chapter: "1",
      p: 0,
      prompt: "Vad beskriver personlighetsdrag?",
      answer: "Relativt stabila tendenser att tänka, känna och handla.",
      options: [
        "Relativt stabila tendenser att tänka, känna och handla.",
        "Exakta regler för varje handling.",
        "Tillfälliga kroppsliga reflexer.",
        "Enbart genetiska egenskaper.",
      ],
    },
    {
      id: "t4",
      chapter: "2",
      p: 0,
      prompt: "En forskare gör blyghet mätbar med formulärpoäng. Vilken metod?",
      answer: "Operationalisering.",
      options: [
        "Operationalisering.",
        "Standardisering.",
        "Replikation.",
        "Betingning.",
      ],
    },
    {
      id: "t5",
      chapter: "2",
      p: 0,
      prompt:
        "Ett test ger liknande resultat vid upprepning under samma villkor. Vad visar det?",
      answer: "Reliabilitet.",
      options: [
        "Reliabilitet.",
        "Validitet i sig.",
        "Polarisering.",
        "Heritabilitet.",
      ],
    },
    {
      id: "t6",
      chapter: "2",
      p: 0,
      prompt:
        "Ett minnestest ska mäta minne och inte läshastighet. Vilken egenskap?",
      answer: "Validitet.",
      options: ["Validitet.", "Reliabilitet.", "Kohesion.", "Konformitet."],
    },
    {
      id: "t7",
      chapter: "2",
      p: 0,
      prompt:
        "Alla gör testet med samma instruktioner och jämförbara villkor. Vilket begrepp?",
      answer: "Standardisering.",
      options: [
        "Standardisering.",
        "Operationalisering.",
        "Attribution.",
        "Socialisation.",
      ],
    },
    {
      id: "t8",
      chapter: "3",
      p: 0,
      prompt: "Vad innebär en heritabilitet på 0,50?",
      answer:
        "Cirka hälften av variationen i populationen förklaras av genetiska skillnader.",
      options: [
        "Cirka hälften av variationen i populationen förklaras av genetiska skillnader.",
        "Hälften av varje individ är genetiskt bestämd.",
        "Hälften av generna är inlärda.",
        "Miljön saknar betydelse.",
      ],
    },
    {
      id: "t9",
      chapter: "3",
      p: 0,
      prompt:
        "En musikalisk ung person söker sig till ett band. Vilken typ av samspel?",
      answer: "Proaktivt.",
      options: ["Proaktivt.", "Evokativt.", "Reaktivt.", "Korrelationellt."],
    },
    {
      id: "t10",
      chapter: "3",
      p: 0,
      prompt: "Ett glatt barn får vuxna att le. Vilken typ av samspel illustrerar detta?",
      answer: "Evokativt.",
      options: ["Evokativt.", "Reaktivt.", "Proaktivt.", "Longitudinellt."],
    },
    {
      id: "t11",
      chapter: "3",
      p: 0,
      prompt:
        "Samma respons känns som kritik för en och uppmuntran för en annan. Vilken typ av samspel illustrerar detta?",
      answer: "Reaktivt.",
      options: ["Reaktivt.", "Proaktivt.", "Evokativt.", "Standardiserat."],
    },
    {
      id: "t12",
      chapter: "3",
      p: 0,
      prompt: "Varför betyder medfött inte alltid ärftligt?",
      answer: "Miljön före födseln kan också påverka utvecklingen.",
      options: [
        "Miljön före födseln kan också påverka utvecklingen.",
        "Alla medfödda drag är rent genetiska.",
        "Ärftlighet börjar först i vuxen ålder.",
        "Begreppen är identiska.",
      ],
    },
    {
      id: "t13",
      chapter: "4",
      p: 0,
      prompt:
        "Ett barn är försiktigt och ängsligt i nya situationer. Vilken ytterlighet hos Kagan?",
      answer: "Hämmat temperament.",
      options: [
        "Hämmat temperament.",
        "Ohämmat temperament.",
        "Demokratiskt ledarskap.",
        "Flytande intelligens.",
      ],
    },
    {
      id: "t14",
      chapter: "4",
      p: 0,
      prompt: "Vilket system förknippas med förväntan på belöning?",
      answer: "BAS.",
      options: ["BAS.", "BIS.", "WAIS.", "ESM."],
    },
    {
      id: "t15",
      chapter: "4",
      p: 0,
      prompt:
        "Vilket system förknippas med hämning vid målkonflikter i den reviderade teorin om förstärkningskänslighet?",
      answer: "BIS.",
      options: ["BIS.", "BAS.", "WAIS.", "ESM."],
    },
    {
      id: "t16",
      chapter: "4",
      p: 0,
      prompt:
        "Vad beskriver styrkan och varaktigheten hos ett spädbarns känsloreaktion?",
      answer: "Reaktivitet.",
      options: ["Reaktivitet.", "Självreglering.", "Självbild.", "Kohesion."],
    },
    {
      id: "t17",
      chapter: "4",
      p: 0,
      prompt: "Vad beskriver förmågan att lugna sig efter en stark reaktion?",
      answer: "Självreglering.",
      options: [
        "Självreglering.",
        "Reaktivitet.",
        "Heritabilitet.",
        "Konformitet.",
      ],
    },
    {
      id: "t18",
      chapter: "5",
      p: 0,
      prompt: "Vilka är de fem stora personlighetsdragen?",
      answer:
        "Neuroticism, extraversion, vänlighet, samvetsgrannhet och öppenhet.",
      options: [
        "Neuroticism, extraversion, vänlighet, samvetsgrannhet och öppenhet.",
        "Minnet, språket, motivationen, perceptionen och intelligensen.",
        "Arv, miljö, jaget, identitet och normer.",
        "BAS, BIS, kognition, känslor och beteende.",
      ],
    },
    {
      id: "t19",
      chapter: "5",
      p: 0,
      prompt:
        "Vilken metod undersöker gemensamma faktorer bakom personlighetsdrag?",
      answer: "Faktoranalys.",
      options: [
        "Faktoranalys.",
        "Intervju som enda metod.",
        "Kontakthypotesen.",
        "Randomisering.",
      ],
    },
    {
      id: "t20",
      chapter: "6",
      p: 0,
      prompt:
        "En elev förklarar ett misslyckande med för lite övning. Vilket begrepp?",
      answer: "Attribution.",
      options: ["Attribution.", "Självbild.", "Konformitet.", "Stigma."],
    },
    {
      id: "t21",
      chapter: "6",
      p: 0,
      prompt: "En elev tror sig kunna lösa en svår uppgift. Vilket begrepp?",
      answer: "Självförmåga.",
      options: [
        "Självförmåga.",
        "Gruppdynamik.",
        "Maktdistans.",
        "Kollektiv intelligens.",
      ],
    },
    {
      id: "t22",
      chapter: "7",
      p: 0,
      prompt:
        "En person strukturerar identiteten genom sin livsberättelse. Vilket perspektiv?",
      answer: "Narrativt.",
      options: [
        "Narrativt.",
        "Korrelationellt.",
        "Fysiologiskt.",
        "Auktoritärt.",
      ],
    },
    {
      id: "t23",
      chapter: "8",
      p: 0,
      prompt: "Vad ingår i psykologins definition av intelligens?",
      answer: "Slutledning, planering, problemlösning och abstrakt tänkande.",
      options: [
        "Slutledning, planering, problemlösning och abstrakt tänkande.",
        "Endast kroppslig styrka.",
        "Endast social status.",
        "Enbart förmågan att följa normer.",
      ],
    },
    {
      id: "t24",
      chapter: "10",
      p: 0,
      prompt: "Vilken gruppform är en nära, långvarig vänkrets ett exempel på?",
      answer: "Intimgrupp.",
      options: [
        "Intimgrupp.",
        "Uppgiftsorienterad grupp.",
        "Social kategori.",
        "Folkmassa.",
      ],
    },
    {
      id: "t25",
      chapter: "10",
      p: 0,
      prompt:
        "Vilken gruppform är ett tillfälligt projektteam med en gemensam uppgift ett exempel på?",
      answer: "Uppgiftsorienterad grupp.",
      options: [
        "Uppgiftsorienterad grupp.",
        "Intimgrupp.",
        "Social kategori.",
        "Folkmassa.",
      ],
    },
    {
      id: "t26",
      chapter: "10",
      p: 0,
      prompt: "Vilket begrepp beskriver gruppens sammanhållning?",
      answer: "Kohesion.",
      options: ["Kohesion.", "Status.", "Attribution.", "Heritabilitet."],
    },
    {
      id: "t27",
      chapter: "10",
      p: 0,
      prompt: "Vad beskriver Tajfels och Turners teori om social identitet?",
      answer:
        "Människor gynnar ofta ingruppen för att upprätthålla en positiv identitet.",
      options: [
        "Människor gynnar ofta ingruppen för att upprätthålla en positiv identitet.",
        "Alla grupper har identiska mål.",
        "Grupptillhörighet saknar betydelse för självbilden.",
        "Fördomar är alltid medfödda.",
      ],
    },
    {
      id: "t28",
      chapter: "10",
      p: 0,
      prompt:
        "En lagmedlem vet vem som kan lösa ett visst problem. Vilket begrepp?",
      answer: "Transaktivt minne.",
      options: [
        "Transaktivt minne.",
        "Episodiskt minne.",
        "Semantiskt minne.",
        "Operant betingning.",
      ],
    },
    {
      id: "t29",
      chapter: "10",
      p: 0,
      prompt: "En ledare diskuterar jämlikt med gruppen. Vilken stil?",
      answer: "Demokratisk.",
      options: ["Demokratisk.", "Auktoritär.", "Låt-gå-stil.", "Reaktiv."],
    },
    {
      id: "t30",
      chapter: "11",
      p: 0,
      prompt: "Vad studerades särskilt i Aschs linjeexperiment?",
      answer: "Konformitet.",
      options: [
        "Konformitet.",
        "Lydnad inför auktoritet.",
        "Altruism.",
        "Intelligens.",
      ],
    },
    {
      id: "t31",
      chapter: "11",
      p: 0,
      prompt: "Vad studerades särskilt i Milgrams experiment?",
      answer: "Lydnad inför auktoritet.",
      options: [
        "Lydnad inför auktoritet.",
        "Kreativitet.",
        "Konformitet i linjebedömning.",
        "Temperament.",
      ],
    },
    {
      id: "t32",
      chapter: "11",
      p: 0,
      prompt:
        "Många ser en person i nöd men väntar på att någon annan ska hjälpa. Vilket fenomen?",
      answer: "Åskådareffekten.",
      options: [
        "Åskådareffekten.",
        "Haloeffekten.",
        "Självuppfyllande profetia.",
        "Exponeringseffekten.",
      ],
    },
    {
      id: "t33",
      chapter: "11",
      p: 0,
      prompt: "En glad folkmassa firar tillsammans. Vilken masshändelse?",
      answer: "Karneval.",
      options: ["Karneval.", "Panik.", "Upplopp.", "Social kategori."],
    },
    {
      id: "t34",
      chapter: "13–14",
      p: 0,
      prompt:
        "En framgångsrik idrottare antas också vara särskilt godhjärtad. Vilket fenomen?",
      answer: "Haloeffekten.",
      options: [
        "Haloeffekten.",
        "Stigma.",
        "Kognitiv dissonans.",
        "Åskådareffekten.",
      ],
    },
    {
      id: "t35",
      chapter: "13–14",
      p: 0,
      prompt:
        "En person pekas ut och utestängs därför att andra kopplar en tillskriven egenskap till negativa stereotyper. Vilket fenomen?",
      answer: "Stigma.",
      options: ["Stigma.", "Haloeffekten.", "Altruism.", "Konformitet."],
    },
    {
      id: "t36",
      chapter: "13–14",
      p: 0,
      prompt: "”Alla medlemmar i den här gruppen är likadana.” Vilket begrepp?",
      answer: "Stereotyp.",
      options: [
        "Stereotyp.",
        "Diskriminering.",
        "Reliabilitet.",
        "Självförmåga.",
      ],
    },
    {
      id: "t37",
      chapter: "16",
      p: 0,
      prompt: "Vad studerar tvåpersonsneurovetenskap?",
      answer: "Hjärnaktiviteten hos båda personerna i ett samspelande par.",
      options: [
        "Hjärnaktiviteten hos båda personerna i ett samspelande par.",
        "Endast en persons hjärna vid visning av bilder.",
        "Enbart genetik.",
        "Enbart gruppens statusordning.",
      ],
    },
    {
      id: "t38",
      chapter: "16",
      p: 0,
      prompt: "När kan ett spegelneuron aktiveras?",
      answer:
        "När individen utför en målinriktad rörelse eller ser motsvarande rörelse.",
      options: [
        "När individen utför en målinriktad rörelse eller ser motsvarande rörelse.",
        "Endast när individen sover.",
        "Enbart när en person läser.",
        "Endast när två personer har samma IQ.",
      ],
    },
    {
      id: "t39",
      chapter: "1",
      p: 0,
      prompt:
        "PROVFOKUS: Förklara begreppen temperament och personlighet samt skillnaden mellan dem. Ge exempel.",
      answer:
        "Temperament är en medfödd reaktionsstil på yttre och inre stimuli. Personlighet är en relativt stabil helhet av tankar, känslor och beteende. Temperament utgör en grund men miljö och erfarenheter formar personligheten. Ett försiktigt barn kan lära sig att agera modigt i sociala situationer.",
      options: [],
    },
    {
      id: "t40",
      chapter: "1",
      p: 0,
      prompt: "PROVFOKUS: Skilj mellan jaget, självbilden och personligheten.",
      answer:
        "Jaget: upplevelsen av att vara en egen person. Självbild: uppfattningen om egna egenskaper. Personlighet: relativt stabil helhet av typiska psykiska egenskaper. Ge ett eget exempel på varje begrepp.",
      options: [],
    },
    {
      id: "t41",
      chapter: "2",
      p: 0,
      prompt:
        "Förklara operationalisering, reliabilitet, validitet och standardisering med ett forskningsexempel.",
      answer:
        "Blyghet operationaliseras som formulärpoäng. Reliabilitet är mätningens stabilitet, validitet om formuläret verkligen mäter blyghet. Standardisering innebär jämförbara instruktioner och villkor. Ett stabilt test kan ändå mäta fel sak.",
      options: [],
    },
    {
      id: "t42",
      chapter: "3",
      p: 0,
      prompt: "Förklara tre typer av samspel mellan arv och miljö med exempel.",
      answer:
        "Proaktivt: väljer en passande miljö, exempelvis musikintresse leder till en hobby. Evokativt: egna drag framkallar reaktioner hos andra, ett glatt barn får leenden. Reaktivt: samma miljö tolkas olika, respons upplevs som uppmuntran eller kritik.",
      options: [],
    },
    {
      id: "t43",
      chapter: "3",
      p: 0,
      prompt:
        "Varför betyder heritabilitet inte att hälften av individens personlighet är ärvd?",
      answer:
        "Heritabilitet är ett statistiskt mått på variation i en population som förklaras av genetiska skillnader. Det delar inte individen i genetiska och miljömässiga delar. Arv och miljö samverkar.",
      options: [],
    },
    {
      id: "t44",
      chapter: "4",
      p: 0,
      prompt:
        "Jämför Kagans hämmade och ohämmade temperament samt BAS och BIS.",
      answer:
        "Hämmat är försiktigt inför det nya, ohämmat nyfiket och positivt; mellanformer finns. BAS främjar närmande till belöningar, BIS bidrar till hämning vid målkonflikter. Reaktivitet och självreglering är olika saker.",
      options: [],
    },
    {
      id: "t45",
      chapter: "5",
      p: 0,
      prompt:
        "Nämn Big Five-dragen, beskriv dem och förklara varför de är dimensioner.",
      answer:
        "Neuroticism (negativa känslor), extraversion (socialitet), vänlighet (samarbete), samvetsgrannhet (ordning och plikt), öppenhet (nyfikenhet och kreativitet). Varje drag förekommer i olika grad; det finns inte fem separata människotyper.",
      options: [],
    },
    {
      id: "t46",
      chapter: "6",
      p: 0,
      prompt:
        "Förklara attribution och självförmåga när en elev misslyckas på ett prov.",
      answer:
        "Attribution är en orsakstolkning, exempelvis för lite övning. Självförmåga är tilltron till att klara nästa prov. Båda påverkar tolkningen av situationen och kommande handlingar.",
      options: [],
    },
    {
      id: "t47",
      chapter: "7",
      p: 0,
      prompt: "Hur hänger identitet och det narrativa perspektivet samman?",
      answer:
        "Identitet är en sammanhängande uppfattning om sig själv, sina egenskaper och sin plats i samhället. Det narrativa perspektivet undersöker livsberättelsens betydelse för personligheten.",
      options: [],
    },
    {
      id: "t48",
      chapter: "10",
      p: 0,
      prompt: "Nämn fyra gruppformer och skilj dem åt med exempel.",
      answer:
        "Intimgrupp: familj eller vänner, långvarig och nära. Uppgiftsorienterad: projektteam med gemensamt mål. Social kategori: stor grupp med litet samspel. Folkmassa: lös sammanslutning, exempelvis publik.",
      options: [],
    },
    {
      id: "t49",
      chapter: "10",
      p: 0,
      prompt: "Varför gynnas ingruppen och hur kan polarisering minskas?",
      answer:
        "Enligt Tajfel och Turner kan grupptillhörighet stärka en positiv social identitet. Skillnader mot utgruppen kan överdrivas. Saklig information om attityder, dialog och empati kan minska polarisering.",
      options: [],
    },
    {
      id: "t50",
      chapter: "10",
      p: 0,
      prompt:
        "Skilj mellan kohesion, synergi, kollektiv intelligens och transaktivt minne.",
      answer:
        "Kohesion: gruppsammanhållning. Synergi: samverkan kan ge mer än summan av enskilda insatser. Kollektiv intelligens: gruppens gemensamma kunskap och problemlösning. Transaktivt minne: vetskap om vem som vet eller kan vad.",
      options: [],
    },
    {
      id: "t51",
      chapter: "11",
      p: 0,
      prompt: "Jämför Aschs och Milgrams forskning och begreppen.",
      answer:
        "Asch undersökte konformitet genom linjeexperimentet, anpassning till gruppens svar. Milgram undersökte lydnad inför auktoritetens order. Båda visar social påverkan men källan till påverkan skiljer sig.",
      options: [],
    },
    {
      id: "t52",
      chapter: "13–14",
      p: 0,
      prompt: "Skilj mellan stereotyp, fördom, diskriminering, stigma och haloeffekt.",
      answer:
        "Stereotyp: gruppgeneralisering. Fördom: negativ attityd. Diskriminering: ojämlik behandling. Stigma: social stämpling som kan leda till statusförlust och utestängning. Haloeffekt: ett intryck färgar omdömet om andra egenskaper hos samma person.",
      options: [],
    },
    {
      id: "t53",
      chapter: "16",
      p: 0,
      prompt:
        "Vad studerar social neurovetenskap? Jämför en- och tvåpersonsstudier och förklara spegelneuron.",
      answer:
        "Social neurovetenskap undersöker social informationsbearbetning och socialt beteende. Enpersonsstudier mäter en persons hjärnaktivitet vid sociala stimuli; tvåpersonsstudier mäter hjärnaktiviteten hos båda personerna medan de samspelar. Spegelneuron kan vara aktiva både när en handling utförs och när en liknande handling observeras.",
      options: [],
    },
  ],
};

const NOTES = [
  [
    "1",
    "Personlighet och jaget",
    "Personlighet: en relativt stabil helhet av psykiska egenskaper och typiska sätt att tänka, känna och handla. Drag beskriver tendenser, inte regler. Jaget = jag är jag. Självbild = hur jag är. Personlighetspsykologin undersöker individuella skillnader.",
  ],
  [
    "2",
    "Forskning och mätning",
    "Operationalisering gör ett fenomen mätbart. Reliabilitet gäller upprepade mätningars stabilitet; validitet gäller om rätt sak mäts; standardisering gör mätningarna jämförbara. Metoder: intervju, formulär, observation, eget material och fysiologiska mätningar.",
  ],
  [
    "3",
    "Arv och miljö",
    "Beteendegenetik, tvilling- och adoptionsstudier. Heritabilitet gäller populationsvariation, inte en individ. I Vukasović och Bratkos metaanalys (2015) uppskattades ärftlighetsgraden för personlighetsdrag till i genomsnitt cirka 40 procent. Skattningen varierade med studiernas upplägg. Medfött är inte alltid ärftligt. Proaktivt: söker miljö. Evokativt: väcker reaktioner. Reaktivt: tolkar och reagerar.",
  ],
  [
    "4",
    "Temperament",
    "Medfödd reaktionsstil och personlighetens biologiska grund. Aktivitet, rytmicitet, försiktighet. Kagan: hämmat, ohämmat och mellanformer. Amygdala och limbiska systemet deltar i känsloreaktioner. BAS: belöning och närmande; BIS: hämning vid målkonflikter i den reviderade teorin. Reaktivitet: styrka, hastighet och varaktighet; självreglering: reglering. Thomas och Chess: lätt, svårt, långsamt anpassningsbart.",
  ],
  [
    "5",
    "Dragteorier och Big Five",
    "Relativt varaktiga, kontinuerliga drag. Faktoranalys undersöker bakomliggande samband och hierarki. Costa och McCrae: femfaktormodellen. Neuroticism, extraversion, vänlighet, samvetsgrannhet och öppenhet. Dragen återfinns i många kulturer.",
  ],
  [
    "6",
    "Motivation och tänkande",
    "Attribution: tolkning av orsak. Motivation: helheten av individens motiv. Handlings- och tolkningsstil: sätt att hantera situationer. Sociokognitiv teori: individens tankar och känslor, handlingar och miljö påverkar varandra. Självförmåga: tilltro till att klara en uppgift.",
  ],
  [
    "7",
    "Identitet och berättelse",
    "Identitet är en sammanhängande uppfattning om sig själv och sin plats. Narrativt perspektiv: livsberättelsen. I McAdams modell kan personligheten beskrivas genom drag, mål och andra anpassningar samt den egna livsberättelsen.",
  ],
  [
    "8",
    "Intelligens",
    "Slutledning, planering, problemlösning och abstrakt tänkande. Begreppet är delvis kulturbundet.",
  ],
  [
    "10",
    "Grupp och social identitet",
    "Grupper kan bygga på samspel, gemensamma mål eller en gemensam social kategori. Intimgrupp, uppgiftsorienterad grupp, social kategori och folkmassa. Tajfel och Turner: gynnande av ingruppen kan stödja en positiv social identitet. Kohesion, gemensamt mål, kompetens och miljö stöder framgång. Roll = beteendeförväntning, status = social ställning. Auktoritär, demokratisk och låt-gå-ledarstil. Gruppdynamik, synergi, kollektiv intelligens, transaktivt minne. Polarisering kan minskas genom dialog, kunskap och empati.",
  ],
  [
    "11",
    "Folkmassor, hjälpande och lydnad",
    "Massfluga: optimism; karneval: glädje; panik: rädsla; upplopp: fientlighet. Åskådareffekt: ansvarsspridning. Altruism: osjälviskt hjälpande. Asch: konformitet, grupptryck. Milgram: lydnad inför auktoritet. Värden styr handling.",
  ],
  [
    "13–14",
    "Social perception",
    "Stigma: social stämpling som kan leda till utestängning. Haloeffekt: ett intryck färgar bedömningen av andra egenskaper. Första intryck: preliminärt schema. Stereotyp: gruppgeneralisering. Fördom: negativ attityd. Diskriminering: ojämlik behandling.",
  ],
  [
    "16",
    "Sociala färdigheter och neurovetenskap",
    "Sociala färdigheter: känslouttryck, tolkning av andra och konflikthantering. Social neurovetenskap studerar social informationsbearbetning. Spegelneuron kan vara aktiva både när en handling utförs och när en liknande handling observeras. Enpersonsstudier mäter en deltagares hjärnaktivitet; tvåpersonsstudier mäter hjärnaktiviteten hos båda deltagarna medan de samspelar.",
  ],
];
