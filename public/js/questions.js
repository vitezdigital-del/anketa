window.survey = {
  title: "Psihološko stanje i ličnost nastavnog kadra",
  intro:
    "Ova anketa namenjena je osobama koje rade u školskom sistemu u Srbiji. Na osnovu svog uvida, procenjujete kakvo je uopšte psihološko stanje nastavnog kadra, kakve su ličnosti nastavnika i kako to utiče na kolektiv i na decu sa kojom rade.",
  duration: "Vreme popunjavanja: oko 10 minuta",
  startLabel: "Započni anketu",
  completeTitle: "Anketa je uspešno završena.",
  completeMessage:
    "Hvala vam što ste izdvojili vreme. Vaša procena pomaže boljem razumevanju psihološkog stanja nastavnog kadra i njegovog uticaja na tim i na učenike. Pored toga će pozitivno uticati i na buduću psihičku stabilnost malog Filipa, jer će znati da ima „na nivou“ kumu!",
  questions: [
    {
      id: "q1",
      question: "Koja je vaša uloga u školskom sistemu?",
      type: "multiple",
      required: true,
      options: [
        "Nastavnik razredne nastave",
        "Nastavnik predmetne nastave",
        "Vaspitač",
        "Stručni saradnik (pedagog, psiholog, defektolog, bibliotekar)",
        "Direktor ili pomoćnik direktora",
        "Administrativno ili tehničko osoblje škole",
        "Ostalo"
      ],
      allowOther: true
    },
    {
      id: "q2",
      question: "U kojoj vrsti ustanove trenutno radite?",
      type: "multiple",
      required: true,
      options: [
        "Predškolska ustanova",
        "Osnovna škola",
        "Gimnazija",
        "Srednja stručna škola",
        "Škola za učenike sa smetnjama u razvoju",
        "Ostalo"
      ],
      allowOther: true
    },
    {
      id: "q3",
      question: "Kako biste, u celini, opisali psihološko stanje nastavnog kadra u vašoj školi?",
      type: "multiple",
      required: true,
      options: [
        "Uglavnom stabilno i uravnoteženo",
        "Pretežno dobro, uz povremeni umor",
        "Mešovito, zavisi od perioda i osobe",
        "Često napeto i preopterećeno",
        "Uglavnom loše, sa znacima iscrpljenosti"
      ],
      allowOther: false
    },
    {
      id: "q4",
      question: "Koliko je, po vašem uvidu, izražen profesionalni stres kod nastavnika?",
      type: "multiple",
      required: true,
      options: [
        "Malo izražen",
        "Umeren",
        "Prilično visok",
        "Vrlo visok",
        "Hroničan i teško se nosi"
      ],
      allowOther: false
    },
    {
      id: "q5",
      question: "Koji znaci psihičkog opterećenja najčešće uočavate kod nastavnog kadra?",
      type: "multiple",
      required: true,
      options: [
        "Umor i pad energije",
        "Razdražljivost i nestrpljenje",
        "Povlačenje i distanca od kolega",
        "Gubitak motivacije za posao",
        "Anksioznost ili stalna napetost",
        "Ostalo"
      ],
      allowOther: true
    },
    {
      id: "q6",
      question: "Kako biste opisali emocionalnu stabilnost nastavnog kadra u svakodnevnom radu?",
      type: "multiple",
      required: true,
      options: [
        "Većina je emocionalno stabilna",
        "Uglavnom stabilna, uz povremene oscilacije",
        "Neujednačena, zavisi od osobe",
        "Česte emocionalne oscilacije",
        "Uglavnom nestabilna"
      ],
      allowOther: false
    },
    {
      id: "q7",
      question: "Kakvo je, uopšte, raspoloženje nastavnika tokom radnog dana?",
      type: "multiple",
      required: true,
      options: [
        "Uglavnom mirno i pribrano",
        "Korektno, ali umorno",
        "Promenljivo",
        "Često neraspoloženo ili napeto",
        "Često iritirano"
      ],
      allowOther: false
    },
    {
      id: "q8",
      question: "Kako biste, uopšte, opisali ličnosti nastavnika u vašoj školi?",
      type: "multiple",
      required: true,
      options: [
        "Predusretljive i saradničke",
        "Odgovorne i savesne, ali zatvorene",
        "Vrlo različite, bez jednog dominantnog tipa",
        "Često povučene i oprezne",
        "Često tvrdoglave ili teške za saradnju",
        "Ostalo"
      ],
      allowOther: true
    },
    {
      id: "q9",
      question: "Koje osobine ličnosti najčešće prepoznajete kod nastavnog kadra?",
      type: "multiple",
      required: true,
      options: [
        "Odgovornost i pedantnost",
        "Empatija i toplina",
        "Strogost i potreba za kontrolom",
        "Povučenost i introvertnost",
        "Nestrpljenje i impulsivnost",
        "Ostalo"
      ],
      allowOther: true
    },
    {
      id: "q10",
      question: "Kako nastavni kadar uglavnom reaguje pod pritiskom (rokovi, inspekcija, konflikti, zahtevi roditelja)?",
      type: "multiple",
      required: true,
      options: [
        "Smireno i konstruktivno",
        "Uz napor, ali profesionalno",
        "Neujednačeno",
        "Često nervozno ili defanzivno",
        "Često gubi strpljenje"
      ],
      allowOther: false
    },
    {
      id: "q11",
      question: "Koliko je, po vašem mišljenju, nastavni kadar empatičan prema učenicima?",
      type: "multiple",
      required: true,
      options: [
        "U velikoj meri",
        "U meri",
        "Delimično",
        "U maloj meri",
        "Nedovoljno"
      ],
      allowOther: false
    },
    {
      id: "q12",
      question: "Kakav je uobičajeni način komunikacije nastavnika sa kolegama?",
      type: "multiple",
      required: true,
      options: [
        "Otvoren i uvažavajući",
        "Korektan, ali formalan",
        "Zavisi od osobe i situacije",
        "Često rezervisan ili distanciran",
        "Često oštar ili konfliktan",
        "Ostalo"
      ],
      allowOther: true
    },
    {
      id: "q13",
      question: "Koliko je nastavni kadar spreman na saradnju i timski rad?",
      type: "multiple",
      required: true,
      options: [
        "U velikoj meri",
        "U meri",
        "Delimično",
        "U maloj meri",
        "Većina radi individualno i zatvoreno"
      ],
      allowOther: false
    },
    {
      id: "q14",
      question: "Kako psihološko stanje nastavnika utiče na atmosferu u kolektivu?",
      type: "multiple",
      required: true,
      options: [
        "Uglavnom pozitivno, kolektiv je podržavajući",
        "Umereno, atmosfera je korektna",
        "Neujednačeno, zavisi od dana i ljudi",
        "Često unosi napetost u tim",
        "Ozbiljno opterećuje odnose u kolektivu"
      ],
      allowOther: false
    },
    {
      id: "q15",
      question: "Koje posledice na tim najčešće uočavate kada je nastavnik psihički opterećen?",
      type: "multiple",
      required: true,
      options: [
        "Lošija komunikacija među kolegama",
        "Više nesporazuma i konflikata",
        "Manja spremnost da se pomogne drugome",
        "Povlačenje iz zajedničkih aktivnosti",
        "Širenje neraspoloženja na ceo kolektiv",
        "Ostalo"
      ],
      allowOther: true
    },
    {
      id: "q16",
      question: "Koliko često psihološko stanje pojedinih nastavnika narušava rad tima?",
      type: "multiple",
      required: true,
      options: [
        "Gotovo nikada",
        "Retko",
        "Povremeno",
        "Često",
        "Skoro stalno"
      ],
      allowOther: false
    },
    {
      id: "q17",
      question: "Kako biste opisali opštu atmosferu u nastavničkom kolektivu?",
      type: "multiple",
      required: true,
      options: [
        "Topla i saradnička",
        "Korektna i profesionalna",
        "Neutralna",
        "Napeta",
        "Loša, sa čestim trenjima"
      ],
      allowOther: false
    },
    {
      id: "q18",
      question: "Kako psihološko stanje nastavnika, po vašem uvidu, utiče na decu u nastavi?",
      type: "multiple",
      required: true,
      options: [
        "Uglavnom povoljno, deca se osećaju sigurno",
        "Uglavnom neutralno",
        "Neujednačeno, zavisi od nastavnika",
        "Često unosi nemir ili nesigurnost",
        "Ozbiljno narušava klimu u odeljenju"
      ],
      allowOther: false
    },
    {
      id: "q19",
      question: "Koliko strpljenja nastavni kadar, uopšte, pokazuje prema učenicima?",
      type: "multiple",
      required: true,
      options: [
        "Veliko strpljenje",
        "Umereno strpljenje",
        "Neujednačeno",
        "Često nestrpljenje",
        "Izraženo nestrpljenje"
      ],
      allowOther: false
    },
    {
      id: "q20",
      question: "Da li nastavnici svoju napetost ili umor prenose na čas?",
      type: "multiple",
      required: true,
      options: [
        "Retko, većina to uspeva da odvoji od nastave",
        "Povremeno se vidi",
        "Kod nekih nastavnika da, kod drugih ne",
        "Često se vidi na času",
        "To je česta pojava"
      ],
      allowOther: false
    },
    {
      id: "q21",
      question: "Koje posledice na učenike najčešće uočavate kada je nastavnik psihički opterećen?",
      type: "multiple",
      required: true,
      options: [
        "Deca postaju nesigurna ili povučena",
        "Raste nemir i nepažnja u odeljenju",
        "Lošiji odnos učenika prema nastavi",
        "Više sukoba između nastavnika i učenika",
        "Pad motivacije kod dece",
        "Ostalo"
      ],
      allowOther: true
    },
    {
      id: "q22",
      question: "U kojoj meri ličnost nastavnika utiče na odnos dece prema školi i učenju?",
      type: "multiple",
      required: true,
      options: [
        "U velikoj meri",
        "U meri",
        "Delimično",
        "U maloj meri",
        "Gotovo nimalo"
      ],
      allowOther: false
    },
    {
      id: "q23",
      question: "Koliko podrške nastavni kadar ima za očuvanje mentalnog zdravlja (kolege, stručna služba, rukovodstvo)?",
      type: "multiple",
      required: true,
      options: [
        "Dovoljno podrške",
        "Delimičnu podršku",
        "Malo podrške",
        "Gotovo nikakvu podršku",
        "Ne mogu da procenim"
      ],
      allowOther: false
    },
    {
      id: "q24",
      question: "Šta, po vašem mišljenju, najviše utiče na psihološko stanje nastavnog kadra?",
      type: "multiple",
      required: true,
      options: [
        "Radno opterećenje i administracija",
        "Odnosi u kolektivu",
        "Pritisak roditelja i javnosti",
        "Status i materijalni položaj profesije",
        "Rad sa zahtevnim odeljenjima",
        "Ostalo"
      ],
      allowOther: true
    },
    {
      id: "q25",
      question: "Imate li dodatni komentar o psihološkom stanju nastavnika, njihovim ličnostima ili uticaju na tim i decu?",
      type: "multiple",
      required: false,
      options: [
        "Nemam dodatnih komentara",
        "Imam primer koji to dobro ilustruje",
        "Želim da ukažem na konkretan problem",
        "Ostalo"
      ],
      allowOther: true
    },
    {
      id: "q26",
      question: "A kakvo je tvoje psihološko stanje, Zorice?",
      type: "multiple",
      required: true,
      options: [
        "Odlično",
        "Vrlo dobro",
        "Stabilno",
        "Kumovi me malo smaraju, ali preživeću."
      ],
      allowOther: false
    },
    {
      id: "q27",
      question: "Da li si „na nivou“?",
      type: "multiple",
      required: true,
      options: ["Da", "Ne"],
      allowOther: false
    },
    {
      id: "q28",
      question: "Pusti Zoro malo muziku da lakše radiš anketu, klikni na dugme ispod ⬇",
      type: "audio",
      required: false,
      src: "audio/hej-zoro.mp3",
      options: [],
      allowOther: false
    },
    {
      id: "q29",
      question:
        "Imamo malo zajedničkih fotografija, ali to je zato što se drugo dete zapostavlja, razumem ja to, ali svakako izaberi koja od ove dve ti se više sviđa:",
      type: "image-choice",
      required: true,
      options: [
        {
          value: "kuma-i-filip-1",
          image: "images/kuma-i-filip-1.jpg",
          alt: "Prva fotografija kume i Filipa"
        },
        {
          value: "kuma-i-filip-2",
          image: "images/kuma-i-filip-2.jpg",
          alt: "Druga fotografija kume i Filipa"
        }
      ],
      allowOther: false
    },
    {
      id: "q30",
      question: "Ja bih jako želeo da mi budeš kuma jer... ⬇",
      type: "audio",
      required: false,
      src: "audio/ja-bez-tebe-ne-mogu-da-zivim.mp3",
      options: [],
      allowOther: false
    },
    {
      id: "q31",
      question: "Ako mi ne budeš ti kuma, ovako ću da te gledam stalno ⬇",
      type: "image",
      required: false,
      src: "images/filip.jpg",
      alt: "Filip",
      options: [],
      allowOther: false
    },
    {
      id: "q32",
      question: "Da li želiš da mi budeš „na nivou“ kuma?",
      type: "multiple",
      required: true,
      options: ["Da", "Naravno", "Apsolutno"],
      allowOther: false
    }
  ]
};
