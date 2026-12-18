// Dati generati da build_data.py (ricerca del 18 dicembre 2026)
const trip = {
  "meta": {
    "departure": "Napoli (NAP)",
    "lastUpdated": "Aggiornato il 18 dicembre 2026",
    "slug": "weekend-estero",
    "title": "Weekend all'estero con i colleghi",
    "shortTitle": "Weekend estero",
    "guests": 4,
    "nights": 2,
    "rooms": 2,
    "checkin": "2027-04-16",
    "checkout": "2027-04-18",
    "datesLabel": "Ven 16 – Dom 18 Aprile 2027",
    "budgetPerPerson": 250,
    "extraPerPerson": 15,
    "gradient": "from-blue-700 via-indigo-700 to-slate-900",
    "description": "Confronto di 4 città europee raggiungibili da Napoli in volo diretto low cost: costo volo + alloggio per 4 colleghi, cibo, itinerario di 3 giorni e preventivo componibile.",
    "priceSources": "Voli: Google Voli (A/R a persona, bagaglio a mano base). Alloggi: Booking.com per 4 adulti, 2 notti. Cibo e trasporti in loco = stime.",
    "stayCriteria": "Appartamenti o stanze private per 4 adulti con voto alto e prezzo totale più basso; niente ostelli a letti separati. Link Booking già impostati su date e 4 adulti.",
    "transportTitle": "Voli diretti da Napoli",
    "transportNote": "Prezzo = andata e ritorno a persona. Gli orari di ritorno vanno riverificati prima dell'acquisto; bagaglio in stiva escluso.",
    "recommendation": "Tirana è la più economica in assoluto (~65 € tra volo e alloggio). Cracovia è la migliore alternativa con più cose da vedere (~125 €). Prima di prenotare: verificare orario di ritorno e bagaglio.",
    "itineraryNote": "Itinerario indicativo: gli orari dipendono dal volo scelto.",
    "footer": "Prezzi verificati il 18 dicembre 2026: possono cambiare. Non è una prenotazione."
  },
  "destinations": [
    {
      "id": "tirana",
      "name": "Tirana",
      "country": "Albania",
      "flag": "🇦🇱",
      "why": "Volo diretto Wizz piu' economico in assoluto + alloggi molto bassi; citta' colorata, vita notturna, cibo economico.",
      "vibe": "",
      "carNeeded": false,
      "foodPerDay": 30,
      "foodNote": "Stima: 25-35 EUR a persona/giorno (cibo+trasporti, citta' molto economica)",
      "localPerPerson": 6,
      "transferNote": "Stima: bus Rinas-centro ~3 EUR a persona (45 min) o taxi ~25-30 EUR a auto (2 auto per 4: ~50 EUR)",
      "bookingQuery": "Tirana",
      "highlights": [
        "Piazza Skanderbeg e Moschea di Et'hem Bey",
        "Blloku (bar, ristoranti, vita notturna)",
        "Funivia Dajti Ekspres + monte Dajti",
        "Bunk'Art 1"
      ],
      "pros": [
        "Il piu' economico di tutti",
        "Alloggi ottimi 9+",
        "Volo diretto breve (1h15)"
      ],
      "cons": [
        "Arrivo in serata venerdi'",
        "Orario ritorno da verificare",
        "Meno monumenti di altre citta'",
        "Albania fuori UE (documento valido, roaming)"
      ],
      "transport": [
        {
          "id": "t0",
          "label": "Wizz Air (diretto NAP-TIA)",
          "detail": "Andata Ven 16/04 18:45-20:00 • Ritorno Dom 18/04 orario da verificare",
          "perPerson": 43,
          "estimate": false,
          "source": "Google Voli, A/R per 1 adulto, ricontrollato 17-18 dic 2026; orario ritorno da verificare",
          "url": "https://www.google.com/travel/flights?q=Flights%20to%20TIA%20from%20NAP%20on%202027-04-16%20through%202027-04-18%20for%204%20adults&curr=EUR&hl=it"
        }
      ],
      "stays": [
        {
          "id": "s0",
          "name": "BV Apartments (2 camere)",
          "type": "Appartamento",
          "rating": 9.5,
          "total": 90,
          "cancellation": "Gratuita fino al 14/04/2027 (tariffa Flexible)",
          "url": "https://www.booking.com/hotel/al/bv-apartments.html?checkin=2027-04-16&checkout=2027-04-18&group_adults=4",
          "estimate": false
        },
        {
          "id": "s1",
          "name": "Your house in Tirana",
          "type": "Appartamento",
          "rating": 9.5,
          "total": 90,
          "cancellation": "non verificata",
          "url": "https://www.booking.com/hotel/al/qera-ditore-tirane.html?checkin=2027-04-16&checkout=2027-04-18&group_adults=4",
          "estimate": false
        },
        {
          "id": "s2",
          "name": "GOAT Apartments Tirana",
          "type": "Appartamento",
          "rating": 9.0,
          "total": 108,
          "cancellation": "non verificata",
          "url": "https://www.booking.com/hotel/al/goat-apartments-tirana.html?checkin=2027-04-16&checkout=2027-04-18&group_adults=4",
          "estimate": false
        }
      ],
      "itinerary": [
        {
          "title": "Venerdì",
          "steps": [
            "Volo 18:45, arrivo 20:00",
            "Transfer + check-in",
            "Cena e drink a Blloku"
          ]
        },
        {
          "title": "Sabato",
          "steps": [
            "Skanderbeg, Moschea, Torre dell'Orologio",
            "Pranzo al Pazari i Ri",
            "Pomeriggio Bunk'Art o Parco Grande",
            "Sera: cena tipica e locali"
          ]
        },
        {
          "title": "Domenica",
          "steps": [
            "Mattina funivia Dajti o relax",
            "Pranzo e shopping",
            "Transfer aeroporto per volo di rientro (orario da verificare)"
          ]
        }
      ],
      "estimateOnly": false
    },
    {
      "id": "cracovia",
      "name": "Cracovia",
      "country": "Polonia",
      "flag": "🇵🇱",
      "why": "Volo diretto Ryanair mattina (weekend lungo sfruttato), centro storico bellissimo, vita economica.",
      "vibe": "",
      "carNeeded": false,
      "foodPerDay": 35,
      "foodNote": "Stima: 30-40 EUR a persona/giorno",
      "localPerPerson": 10,
      "transferNote": "Stima: treno aeroporto-centro ~4-5 EUR a persona (20 min); Uber/taxi ~15-20 EUR a auto",
      "bookingQuery": "Cracovia",
      "highlights": [
        "Rynek Glowny e Sukiennice",
        "Castello di Wawel",
        "Kazimierz (quartiere ebraico, locali)",
        "Miniere di sale di Wieliczka (opzionale)"
      ],
      "pros": [
        "Arrivo al mattino: weekend pieno",
        "Centro compatto e bello",
        "Costi locali bassi"
      ],
      "cons": [
        "Volo 93 EUR: il doppio di Tirana",
        "Aprile fresco",
        "Alloggi migliori fuori centro"
      ],
      "transport": [
        {
          "id": "t0",
          "label": "Ryanair (Ryanair Sun, diretto NAP-KRK)",
          "detail": "Andata Ven 16/04 08:10-10:15 • Ritorno Dom 18/04 orario da verificare",
          "perPerson": 93,
          "estimate": false,
          "source": "Google Voli, A/R per 1 adulto, ricontrollato 17-18 dic 2026; orario ritorno da verificare",
          "url": "https://www.google.com/travel/flights?q=Flights%20to%20KRK%20from%20NAP%20on%202027-04-16%20through%202027-04-18%20for%204%20adults&curr=EUR&hl=it"
        }
      ],
      "stays": [
        {
          "id": "s0",
          "name": "Way2Stay Bosacka (Grzegorzki)",
          "type": "Appartamento",
          "rating": 8.4,
          "total": 147,
          "cancellation": "non verificata",
          "url": "https://www.booking.com/hotel/pl/bosacka-station-by-mzuri.html?checkin=2027-04-16&checkout=2027-04-18&group_adults=4",
          "estimate": false
        },
        {
          "id": "s1",
          "name": "Apartament Secesja (Zwierzyniec)",
          "type": "Appartamento",
          "rating": 9.7,
          "total": 149,
          "cancellation": "non verificata",
          "url": "https://www.booking.com/hotel/pl/apartament-secesja-krakow.html?checkin=2027-04-16&checkout=2027-04-18&group_adults=4",
          "estimate": false
        },
        {
          "id": "s2",
          "name": "Apartament Berka 9 (Kazimierz)",
          "type": "Appartamento",
          "rating": 8.9,
          "total": 148,
          "cancellation": "non verificata",
          "url": "https://www.booking.com/hotel/pl/apartament-berka-9-krakow.html?checkin=2027-04-16&checkout=2027-04-18&group_adults=4",
          "estimate": false
        }
      ],
      "itinerary": [
        {
          "title": "Venerdì",
          "steps": [
            "Arrivo 10:15, bagagli in hotel",
            "Rynek Glowny + Sukiennice",
            "Wawel nel pomeriggio",
            "Cena pierogi, sera a Kazimierz"
          ]
        },
        {
          "title": "Sabato",
          "steps": [
            "Wieliczka o Schindler Factory",
            "Pranzo zapiekanka a Plac Nowy",
            "Passeggiata Planty e Vistola",
            "Sera pub crawl"
          ]
        },
        {
          "title": "Domenica",
          "steps": [
            "Mattina relax / mercato",
            "Transfer aeroporto, volo di rientro (orario da verificare)"
          ]
        }
      ],
      "estimateOnly": false
    },
    {
      "id": "barcellona",
      "name": "Barcellona",
      "country": "Spagna",
      "flag": "🇪🇸",
      "why": "Voli diretti Vueling/Wizz bassi per aprile; alloggio caro ma ostelli accessibili.",
      "vibe": "",
      "carNeeded": false,
      "foodPerDay": 52,
      "foodNote": "Stima: 45-60 EUR a persona/giorno",
      "localPerPerson": 12,
      "transferNote": "Stima: Aerobus ~7,25 EUR a tratta a persona; metro L9 Sud ~5,50 EUR",
      "bookingQuery": "Barcellona",
      "highlights": [
        "Sagrada Familia (esterno)",
        "Barri Gotic e Rambla",
        "Park Guell / Bunkers del Carmel",
        "Barceloneta"
      ],
      "pros": [
        "Volo economico",
        "Citta' piu' famosa e varia"
      ],
      "cons": [
        "Alloggio ~3x Tirana",
        "Arrivo a mezzanotte",
        "Tassa di soggiorno alta",
        "Costi in loco piu' alti"
      ],
      "transport": [
        {
          "id": "t0",
          "label": "Vueling (diretto NAP-BCN)",
          "detail": "Andata Ven 16/04 21:55-00:05+1 • Ritorno Dom 18/04 orario da verificare",
          "perPerson": 67,
          "estimate": false,
          "source": "Google Voli, A/R per 1 adulto, ricontrollato 17-18 dic 2026; orario ritorno da verificare",
          "url": "https://www.google.com/travel/flights?q=Flights%20to%20BCN%20from%20NAP%20on%202027-04-16%20through%202027-04-18%20for%204%20adults&curr=EUR&hl=it"
        },
        {
          "id": "t1",
          "label": "Wizz Air (diretto)",
          "detail": "Andata Ven 16/04 06:20-08:20 • Ritorno Dom orario da verificare",
          "perPerson": 86,
          "estimate": false,
          "source": "Google Voli 17/12/2026",
          "url": "https://www.google.com/travel/flights?q=Flights%20to%20BCN%20from%20NAP%20on%202027-04-16%20through%202027-04-18%20for%204%20adults&curr=EUR&hl=it"
        }
      ],
      "stays": [
        {
          "id": "s0",
          "name": "Apartamento 3 hab. F2 (L'Hospitalet, metro)",
          "type": "Appartamento",
          "rating": null,
          "total": 409,
          "cancellation": "non verificata",
          "url": "https://www.booking.com/hotel/es/f2-3-bedrooms-apartment-in-barcelona.html?checkin=2027-04-16&checkout=2027-04-18&group_adults=4",
          "estimate": false
        },
        {
          "id": "s1",
          "name": "WEFLATING Fira (L'Hospitalet)",
          "type": "Appartamento",
          "rating": 7.8,
          "total": 461,
          "cancellation": "non verificata",
          "url": "https://www.booking.com/hotel/es/6-a-1-del-metro-centro-15.html?checkin=2027-04-16&checkout=2027-04-18&group_adults=4",
          "estimate": false
        },
        {
          "id": "s2",
          "name": "MH Apartments Sant Pau",
          "type": "Appartamento",
          "rating": 8.4,
          "total": 616,
          "cancellation": "non verificata",
          "url": "https://www.booking.com/hotel/es/sensation-urban-style.html?checkin=2027-04-16&checkout=2027-04-18&group_adults=4",
          "estimate": false
        }
      ],
      "itinerary": [
        {
          "title": "Venerdì",
          "steps": [
            "Volo serale, arrivo 00:05: check-in tardivo (verificare reception 24h)"
          ]
        },
        {
          "title": "Sabato",
          "steps": [
            "Sagrada Familia, Eixample",
            "Barri Gotic, Born",
            "Tramonto ai Bunkers del Carmel",
            "Sera tapas"
          ]
        },
        {
          "title": "Domenica",
          "steps": [
            "Barceloneta mattina",
            "Pranzo",
            "Aerobus, volo di rientro (orario da verificare)"
          ]
        }
      ],
      "estimateOnly": false
    },
    {
      "id": "budapest",
      "name": "Budapest",
      "country": "Ungheria",
      "flag": "🇭🇺",
      "why": "Diretti Wizz/Ryanair, terme e vita notturna, alloggi economici.",
      "vibe": "",
      "carNeeded": false,
      "foodPerDay": 42,
      "foodNote": "Stima: 35-50 EUR a persona/giorno",
      "localPerPerson": 10,
      "transferNote": "Stima: bus 100E ~2.200 HUF (~5,50 EUR) a persona verso Deak Ter; taxi ~25 EUR a auto",
      "bookingQuery": "Budapest",
      "highlights": [
        "Terme Szechenyi",
        "Ruin bar nel quartiere ebraico",
        "Parlamento e Bastione dei Pescatori",
        "Crociera sul Danubio"
      ],
      "pros": [
        "Terme e vita notturna",
        "Alloggi buoni a poco",
        "Arrivo a mezzogiorno"
      ],
      "cons": [
        "Volo piu' caro (132)",
        "Ritorno non verificato"
      ],
      "transport": [
        {
          "id": "t0",
          "label": "Wizz Air (diretto NAP-BUD)",
          "detail": "Andata Ven 16/04 11:55-13:40 • Ritorno Dom 18/04 orario da verificare",
          "perPerson": 132,
          "estimate": false,
          "source": "Google Voli, A/R per 1 adulto, ricontrollato 17-18 dic 2026; orario ritorno da verificare",
          "url": "https://www.google.com/travel/flights?q=Flights%20to%20BUD%20from%20NAP%20on%202027-04-16%20through%202027-04-18%20for%204%20adults&curr=EUR&hl=it"
        }
      ],
      "stays": [
        {
          "id": "s0",
          "name": "Budapest Center (Akacfa utca)",
          "type": "Appartamento",
          "rating": 9.6,
          "total": 153,
          "cancellation": "non verificata",
          "url": "https://www.booking.com/hotel/hu/budapest-center-budapest1.html?checkin=2027-04-16&checkout=2027-04-18&group_adults=4",
          "estimate": false
        },
        {
          "id": "s1",
          "name": "Little Americas Concert Hall Apartments",
          "type": "Appartamento",
          "rating": 8.0,
          "total": 177,
          "cancellation": "non verificata",
          "url": "https://www.booking.com/hotel/hu/little-americas-concert-hall.html?checkin=2027-04-16&checkout=2027-04-18&group_adults=4",
          "estimate": false
        },
        {
          "id": "s2",
          "name": "No. 11 Apartment (2 bagni)",
          "type": "Appartamento",
          "rating": 8.8,
          "total": 184,
          "cancellation": "non verificata",
          "url": "https://www.booking.com/hotel/hu/no-eleven-apartment.html?checkin=2027-04-16&checkout=2027-04-18&group_adults=4",
          "estimate": false
        }
      ],
      "itinerary": [
        {
          "title": "Venerdì",
          "steps": [
            "Arrivo 13:40, check-in",
            "Passeggiata Pest, Parlamento",
            "Cena e ruin bar"
          ]
        },
        {
          "title": "Sabato",
          "steps": [
            "Castello di Buda e Bastione dei Pescatori",
            "Terme Szechenyi",
            "Sera ruin bar"
          ]
        },
        {
          "title": "Domenica",
          "steps": [
            "Mercato Centrale",
            "Transfer, volo di rientro (orario da verificare)"
          ]
        }
      ],
      "estimateOnly": false
    }
  ]
};

export default trip;
