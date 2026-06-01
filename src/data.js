import TioktaImg from "./img/Tiokta.png";
import Indutsit from "./img/Indutsit.png";
import Trigamin from "./img/Trigamin.png";
import Amantal from "./img/Amantal.png";
import Asiron from "./img/Asiron.png";
import Moksifilaks from "./img/Moksifilaks.png";
import IndutsitRastvor from "./img/IndutsitRastvor.png";
import kveniks from "./img/kveniks.png";
import tirista from "./img/Tirista.png";
import Salvita from "./img/Salvita.png";

export const drugs = [
  {
    id: 1, slug: "tiokta", name: "Tiokta", dose: "50 ml",
    category: "Rastvor",
    categoryUz: "Rastvor", categoryRu: "Раствор",
    tagUz: "", tagRu: "",
    formUz: "Rastvor", formRu: "Rаствор",
    quantityUz: "50 Ml", quantityRu: "50 Ml",
    manufacturer: "Temur med", price: "77 000",
    tagColor: "tag-orange", bgColor: "#eff6ff", pillColor: "#F17E01",
    image: TioktaImg, top: true, shape: "round",
    indicationsUz: ["Antioksidant, hujayralarni erkin radikallar shikastlashidan himoya qiladi.", "Hujayralarda energiya almashinuvini yaxshilaydi, asab tizimi faoliyatini qo'llab-quvvatlaydi.", "To'qimalarning qayta tiklanishi va regeneratsiyasini rag'batlantiradi.", "Yallig'lanish jarayonlarini kamaytiradi.", "Qondagi qand (shakar) miqdorini normal me'yorda ushlab turadi.", "Yuqori biologik o'zlashtirilishi (biomavjudligi) va organizm tomonidan yaxshi qabul qilinishi."],
    indicationsRu: ["Антиоксидант, защищает клетки от повреждения свободными радикалами.", "Улучшает энергетический обмен в клетках, поддерживает работу нервной системы.", "Стимулирует восстановление ирегенерацию тканей.", "Снижает воспалительные процессы.", "Поддерживает нормальный уровеньсахара в крови.", "Высокая биодоступность и хорошая переносимость."],
    // data.js ichida id: 1 bo'lgan dori uchun:
dosageUz: [
  {
    holat: "Kattalarda diabetik neyropatiyada",
    doza: "kuniga 300-600 mg (bo'lingan holda)",
    muddati: "3 haftadan 6 haftagacha"
  },
  {
    holat: "Kattalarda umumiy tiklanish davrida",
    doza: "Kuniga 100-300 mg",
    muddati: "2 haftadan 4 haftagacha istemol qilinadi"
  },
  {
    holat: "Keksa yoshdagi bemorlar",
    doza: "Kuniga 100-300 mg",
    muddati: "Individual sxema bo'yicha"
  }
],
    dosageRu: [
  {
    holat: "При диабетической нейропатии у взрослых",
    doza: "300-600 мг в сутки (в раздельных дозах)",
    muddati: "от 3 до 6 недель"
  },
  {
    holat: "В период общего восстановления у взрослых",
    doza: "100-300 мг в сутки",
    muddati: "принимать от 2 до 4 недель"
  },
  {
    holat: "Пациенты пожилого возраста",
    doza: "100-300 мг в сутки",
    muddati: "По индивидуальной схеме"
  }
],
    compositionUz: "Tiokta kislata",
    compositionRu: "Тиокта кислота",
    contraindicationsUz: [
    "Tiokta kislotasiga yoki preparatning boshqa komponentlariga shaxsiy yuqori sezuvchanlik (batahammullik).",
    "Jigar va buyrak funksiyasining og'ir buzilishlari (shifokor ko'rsatmasi bo'yicha).",
    "O'tkir jigar kasalliklari.",
    "Bolalar yoshi (shifokor tavsiyasisiz).",
    "Homiladorlik va laktatsiya davri (mutaxassis maslahati talab etiladi)."
  ],
    contraindicationsRu: [
    "Индивидуальная непереносимость тиоктовой кислоты или компонентов препарата.",
    "Тяжёлые нарушения функции печени и почек (по назначению врача).",
    "Острые заболевания печени.",
    "Детский возраст (без рекомендации врача).",
    "Беременность и период лактации (требуется консультация специалиста)."
  ],
  },
//   {
//     id: 2, slug: "indutsit-velta", name: "Indutsit sirop", dose: "50mg",
//     category: "Sirop",
//     categoryUz: "Sirop", categoryRu: "Сироп",
//     tagUz: "", tagRu: "",
//     formUz: "Sirop", formRu: "Сироп",
//     quantityUz: "50mg", quantityRu: "50 мг",
//     manufacturer: "Temur med", price: "225 000",
//     tagColor: "tag-green", bgColor: "#f0fdf4", pillColor: "#10b981",
//     image: Indutsit, top: false, shape: "oval",
//     indicationsUz:[
//     "Nerv hujayralarining regeneratsiyasini ta'minlaydi;",
//     "To'qimalar shishini bartaraf etadi;",
//     "Nerv hujayralari o'tkazuvchanligini yaxshilaydi;",
//     "Nerv faoliyatini yaxshilaydi;",
//     "Bolalarda aqliy zaiflikni korreksiyalashda yordam beradi;",
//     "Bosh miya tonusini yaxshilaydi;",
//     "Ishtahani yaxshilashga yordam beradi;",
//     "Turli xil kasalliklardan keyingi reabilitatsiyani tezlashtiradi;",
//     "Immun tizimini mustahkamlaydi;",
//     "Sport bilan shug'ullanuvchilarda jismoniy yuklamaga nisbatan chidamlilikni oshiradi;",
//     "Yurak va nerv tizimi faoliyatiga ijobiy ta'sir ko'rsatadi;",
//     "Yog' va oqsil almashinuvini me'yorlashtiradi;",
//     "Nerv hujayralarining gipoksiyaga chidamliligini oshiradi, anaerob glikoliz va keton tanachalari hosil bo'lishini kamaytirish orqali laktoatsidozni bartaraf etadi."
//   ],
//     indicationsRu: [
//     "Обеспечивает регенерацию нервных клеток;",
//     "Устраняет отёчность тканей;",
//     "Улучшает проводимость нервных клеток;",
//     "Улучшает нервную деятельность;",
//     "Помогает в коррекции умственной отсталости у детей;",
//     "Улучшает тонус головного мозга;",
//     "Способствует улучшению аппетита;",
//     "Ускоряет реабилитацию после различных заболеваний;",
//     "Укрепляет иммунную систему;",
//     "Повышает выносливость к физическим нагрузкам у спортсменов;",
//     "Положительно влияет на деятельность сердца и нервной системы;",
//     "Нормализует жировой и белковый обмен;",
//     "Повышает устойчивость нервных клеток к гипоксии, устраняет лактоацидоз путем снижения анаэробного гликолиза и образования кетоновых тел."
//   ],
//     dosageUz: [
//   {
//     holat: "2 oylikdan boshlab",
//     doza: "20 tomchi",
//     muddati: "2-3 mahal"
//   },
//   {
//     holat: "6 yoshdan 12 yoshgacha",
//     doza: "25-40 tomchi",
//     muddati: "2-3 mahal"
//   },
//   {
//     holat: "O'sishdan ortda qolishda",
//     doza: "40 tomchi",
//     muddati: "2-3 mahal"
//   },
//   {
//     holat: "Katta yoshdagi bemorlar",
//     doza: "2,5-7,5 ml",
//     muddati: "2-3 mahal"
//   }
// ],
//     dosageRu: [
//   {
//     holat: "Начиная с 2-месячного возраста",
//     doza: "20 капель",
//     muddati: "2-3 раза в день"
//   },
//   {
//     holat: "С 6 до 12 лет",
//     doza: "25-40 капель",
//     muddati: "2-3 раза в день"
//   },
//   {
//     holat: "При задержке роста",
//     doza: "40 капель",
//     muddati: "2-3 раза в день"
//   },
//   {
//     holat: "Взрослые пациенты",
//     doza: "2,5-7,5 мл",
//     muddati: "2-3 раза в день"
//   }
// ],
//     compositionUz: [
//     "Sitikolin natriy — 100 mg/ml ", 
//     " Levokarnitin — 150 mg/ml ",
//     " Magniy laktat — 40 mg/ml"
//   ],
//     compositionRu: [
//     "Ситиколин натрия — 100 мг/мл ",
//     " Левокарнитин — 150 мг/мл  ",
//     " Магния лактат — 40 мг/мл "
//   ],
//     contraindicationsUz: [
//     "Preparatning tarkibiy qismlariga nisbatan yuqori sezuvchanlik;",
//     "Parasimpatik asab tizimi tonusining oshishi;",
//     "Alkaloz, atsidoz;",
//     "O'tkir buyrak yetishmovchiligi."
//   ],
//     contraindicationsRu: [
//     "Повышенная чувствительность к компонентам препарата;",
//     "Повышение тонуса парасимпатической нервной системы;",
//     "Алкалоз, ацидоз;",
//     "Острая почечная недостаточность."
//   ],
//   },
  {
    id: 3, slug: "Trigamin", name: "Trigamin", dose: "50Ml",
    category: "Rastvor",
    categoryUz: "Rastvor", categoryRu: "Раствор",
    tagUz: "", tagRu: "",
    formUz: "Rastvor", formRu: "Rastvor",
    quantityUz: "50 Ml", quantityRu: "50 Ml",
    manufacturer: "Temur med", price: "142 000",
    tagColor: "tag-red", bgColor: "#fffbeb", pillColor: "#A52C2E",
    image: Trigamin, top: true, shape: "round",
    indicationsUz: [
    "Ekstrakorporal qon aylanishini qo'llashdagi operatsiya;",
    "Periferik qon aylanishlarining buzilishlarida;",
    "Bosh miya va yurak-qon tomirlarining aterosklerozi, periferik qon tomirlarning aterosklerozi, shu jumladan vaqti-vaqti bilan paydo bo'ladigan oqsoq ko'rinishlari;",
    "O'pkaning surunkali obstruktiv kasalligi, interstitsial pnevmoniya, idiopatik o'pka gipertenziyasi, o'pkaning surunkali postembolik gipertenziyasi;",
    "Yurak ishemik kasalligi, arterial gipertenziya, o'tkir miokard infarkti va bosh miya qon aylanishining o'tkir buzilishi o'tkazilganidan keyingi holat, miokardiopatiya, surunkali yurak yetishmovchiligi, giperxolesterinemiya, stenokardiya;",
    "Turli etiologiyali o'tkir va surunkali gepatitlar;",
    "Diabetik angiopatiya."
  ],
    indicationsRu: [
    "Операции с использованием экстракорпорального кровообращения;",
    "Нарушения периферического кровообращения;",
    "Атеросклероз головного мозга и сердечно-сосудистой системы, атеросклероз периферических сосудов, включая проявления перемежающейся хромоты;",
    "Хроническая обструктивная болезнь легких, интерстициальная пневмония, идиопатическая легочная гипертензия, хроническая постэмболическая легочная гипертензия;",
    "Ишемическая болезнь сердца, артериальная гипертензия, состояние после перенесенного острого инфаркта миокарда и острого нарушения мозгового кровообращения, миокардиопатия, хроническая сердечная недостаточность, гиперхолестеринемия, стенокардия;",
    "Острые и хронические гепатиты различной этиологии;",
    "Диабетическая ангиопатия."
  ],
    dosageUz: [
  {
    holat: "O'tkir miokard infarktida, ishemiyada va shok holatlarini davolashda",
    doza: "100-200 ml",
    muddati: "2 kundan 7 kungacha"
  },
  {
    holat: "Ekstrakorporal qon aylanishi (EKQ) muolajasi amalga oshirilayotgan patsiyentlarga",
    doza: "100 ml",
    muddati: "5-7 kun"
  },
  {
    holat: "Parenteral oziqlanishda bo'lgan og'ir holatdagi patsiyentlarga",
    doza: "50-100 ml",
    muddati: "3-7 kun"
  },
  {
    holat: "Transfuzion davolashda (ko'p marta qon quyishlarda)",
    doza: "50-100 ml",
    muddati: "3-5 kun"
  }
],
    dosageRu: [
  {
    holat: "При остром инфаркте миокарда, ишемии и для лечения шоковых состояний",
    doza: "100-200 мл",
    muddati: "от 2 до 7 дней"
  },
  {
    holat: "Пациентам, проходящим процедуру экстракорпорального кровообращения (ЭКК)",
    doza: "100 мл",
    muddati: "5-7 дней"
  },
  {
    holat: "Тяжелобольным пациентам, находящимся на парентеральном питании",
    doza: "50-100 мл",
    muddati: "3-7 дней"
  },
  {
    holat: "При трансфузионной терапии (при многократных переливаниях крови)",
    doza: "50-100 мл",
    muddati: "3-5 дней"
  }
],
    compositionUz: [
    " Fruktoza-1,6-difosfat — 5,0 gr (FDF); ",
    " L-arginin gidroxloridi — 2,1 gr; ",
    "Suksinat kislota (Yantar kislotasi) — 0,2 gr."
  ],
    compositionRu: [
    "Фруктозо-1,6-дифосфат — 5,0 г (ФДФ); ",
    "L-аргинина гидрохлорид — 2,1 г; ",
    "Янтарная кислота — 0,2 г. "
  ],
    contraindicationsUz: [
    "Preparatga yuqori sezuvchanlik;",
    "Giperfosfatemiya (qonda fosfatlar miqdorining ko'payishi);",
    "Buyrak yetishmovchiligi;",
    "18 yoshgacha bo'lgan bolalar va o'smirlar yoshi (samoradorligi va xavfsizligi aniqlanmagan);",
    "Giperxloremik atsidoz;",
    "Anamnezda allergik reaksiyalar mavjudligi;",
    "Homiladorlik va laktatsiya davri (xavfsizligi va samaradorligi bo'yicha ma'lumotlar yo'qligi sababli);",
    "Kaliy tejovchi diuretiklar, shuningdek, spironolaktonning qo'llanilishi."
  ],
    contraindicationsRu: [
    "Повышенная чувствительность к препарату;",
    "Гиперфосфатемия;",
    "Почечная недостаточность;",
    "Детский и подростковый возраст до 18 лет (эффективность и безопасность не установлены);",
    "Гиперхлоремический ацидоз;",
    "Аллергические реакции в анамнезе;",
    "Беременность и период лактации (ввиду отсутствия данных по безопасности и эффективности);",
    "Применение калийсберегающих диуретиков, а также спиронолактона."
  ],
  },
  {
    id: 4, slug: "Amantal", name: "Amantal", dose: "200ml",
    category: "Rastvor",
    categoryUz: "Rastvor", categoryRu: "Раствор",
    tagUz: "", tagRu: "",
    formUz: "Rastvor", formRu: "Rastvor",
    quantityUz: "200ml", quantityRu: "200ml",
    manufacturer: "Temur med", price: "130 000",
    tagColor: "tag-blue", bgColor: "#89edffa1", pillColor: "#3bfee7",
    image: Amantal, top: true, shape: "oval",
    indicationsUz: ["Parkinson kasalligi (shu jumladan akinetik krizlar, L-dopa chaqirgan diskineziyalar); Turli etiologiyali parkinsonizm sindromi; Quyidagilar natijasida yuzaga kelgan vigillik (ongning buzilishi: karklik, sopor, koma, uyg'oqlik va me'yoriy reaksiyalarga bo'lgan qobiliyatning pasayishi; diqqatning buzilishi) va tashabbuskorlikning (normal ong fonida atrof-muhitga bo'lgan qiziqishning pasayishi – to'liq apatiyadan tortib psixosomatik noadekvat qo'zg'aluvchanlikgacha) buzilishlari: bosh miya qon aylanishining o'tkir buzilishi (ishemik va gemorragik insultlar, subaraxnoidal qon quyilishi), diffuz miya ishemiyasi (yurak-qon tomir yetishmovchiligida), kalla-bosh miya jarohati, kalla ichi kompressiv jarayoni (bosh miya o'smasi, bosh miyaga metastazlar, anevrizma), endogen intoksikatsiyalar (diabet, uremiya, koma), ekzogen intoksikatsiyalar (uyqu dori, alkogol, narkozdan keyingi psixotik sindrom); Asab tizimining yuqumli kasalliklari (meningit, ensefalit va h.k.); Tranzitor sindrom; Xantington xoreyasi; Degenerativ demensiya, qon tomir demensiyasi; Neyroleptik ekstrapiramidal sindromlar; Herpes Zoster va gerpesdan keyingi nevralgiya; Neyropatik og'riq; Multitizimli atrofiya; Gepatit C; Gripp A."],
    indicationsRu: ["Болезнь Паркинсона (в том числе акинетические кризы, L-допа-индуцированные дискинезии); Синдром паркинсонизма различной этиологии; Нарушения вигильности (нарушение сознания: оглушение, сопор, кома, снижение способности к бодрствованию и нормальным реакциям; нарушение внимания) и инициативности (снижение интереса к окружающему миру на фоне нормального сознания – от полной апатии до психосоматического неадекватного возбуждения) в результате: острого нарушения мозгового кровообращения (ишемические и геморрагические инсульты, субарахноидальное кровоизлияние), диффузной церебральной ишемии (при сердечно-сосудистой недостаточности), черепно-мозговой травмы, внутричерепного компрессионного процесса (опухоль головного мозга, метастазы в головной мозг, аневризма), эндогенных интоксикаций (диабет, уремия, кома), экзогенных интоксикаций (снотворные, алкоголь, психотический постнаркотический синдром); Инфекционных заболеваний нервной системы (менингит, энцефалит и т.д.); Транзиторного синдрома; Хорея Хантингтона; Дегенеративная деменция, сосудистая деменция; Нейролептические экстрапирамидные синдромы; Herpes Zoster и постгерпетическая невралгия; Нейропатическая боль; Мультисистемная атрофия; Гепатит С; Грипп А.",],
    dosageUz: [
  {
    holat: "Sergaklik va tashabbuskorlik buzilishlarida",
    doza: "kuniga 1 marta 250 ml infuziya",
    muddati: "7-14 kun"
  },
  {
    holat: "Parkinson kasalligining rivojlangan bosqichlarida",
    doza: "kuniga 1-2 marta 250 ml infuziya",
    muddati: "5-7 kun"
  },
  {
    holat: "Akinetik krizlarda",
    doza: "kuniga 2-3 marta 250 ml infuziya",
    muddati: "7-14 kun"
  },
  {
    holat: "Nevralgiya va o'rab oluvchi gerpesda",
    doza: "kuniga 1 marta 250 ml infuziya",
    muddati: "7 kun"
  }
],
    dosageRu: [
  {
    holat: "При нарушениях вигильности и инициативности",
    doza: "1 инфузия по 250 мл",
    muddati: "7-14 дней"
  },
  {
    holat: "При развитых стадиях болезни Паркинсона",
    doza: "1-2 инфузии по 250 мл",
    muddati: "5-7 дней"
  },
  {
    holat: "При акинетических кризах",
    doza: "2-3 инфузии по 250 мл",
    muddati: "7-14 дней"
  },
  {
    holat: "При невралгии и опоясывающем герпесе",
    doza: "1 инфузия по 250 мл",
    muddati: "7 дней"
  }
],
    compositionUz: "Amantadin sulfat",
    compositionRu: "Амантадина сульфат",
    contraindicationsUz: ["Preparatning har qanday komponentiga yuqori sezuvchanlik; Og'ir turg'un yurak yetishmovchiligi (Nyu-York yurak assotsiatsiyasi shkalasi bo'yicha IV sinf), kardiomiopatiya, miokardit; II va III darajali atrioventrikulyar blokada; Yurak qisqarishlari chastotasi daqiqasiga 55 tadan kam bo'lgan bradikardiya; QT intervalining 420 ms dan ortiq uzayishi, qorincha aritmiyasi (shu jumladan, qorinchalar titrashi); Homiladorlik va emizish davri; Qonda kaliy va magniy miqdorining kamayishi; QT intervalini uzaytiradigan preparatlar bilan bir vaqtda qabul qilish; Yana yaqqol namoyon bo'lgan buyrak yetishmovchiligi (kreatinin klirensi daqiqasiga 10 ml dan kam); Bolalar yoshi; Nasliy galaktoza yetishmovchiligi, laktaza defitsiti, glyukoza-galaktoza malabsorbsiyasi, fenilketonuriya, saxaroza-izomaltoza yetishmovchiligi, nasliy fruktoza yetishmovchiligi; Ehtiyotkorlik bilan: prostata bezi giperplaziyasi, tor burchakli glaukoma, turli og'irlik darajasidagi buyrak yetishmovchiligi (preparatning to'planib qolish xavfi mavjud), ajitatsiya (ruhiy-g'alayon), deliriy."],
    contraindicationsRu: ["Гиперчувствительность к любому из компонентов препарата; Тяжелая застойная сердечная недостаточность (IV класс по шкале Нью-Йоркской Кардиологической Ассоциации), кардиомиопатия, миокардит; Атриовентрикулярная блокада II и III степени; Брадикардия с частотой сердечных сокращений менее 55 уд/мин; Удлинение интервала QT более 420 мс, желудочковая аритмия (в том числе трепетания желудочков); Беременность и период грудного вскармливания; Пониженное содержание в крови калия и магния; Одновременный прием с препаратами, удлиняющими интервал QT; Выраженная почечная недостаточность (клиренс креатинина менее 10 мл/мин); Детский возраст; Наследственная галактозная недостаточность, лактазный дефицит, глюкозно-галактозная мальабсорбция, фенилкетонурия, сахарозо-изомальтозная недостаточность, наследственная фруктозная недостаточность; С осторожностью: гиперплазия предстательной железы, узкоугольная глаукома, почечная недостаточность различной степени тяжести (существует риск кумуляции препарата), ажитация, делирий.",
  ],
  },
  {
    id: 5, slug: "Asiron", name: "Aseron", dose: "Anpula 2ml",
    category: "Rastvor",
    categoryUz: "Rastvor", categoryRu: "Раствор",
    tagUz: "", tagRu: "",
    formUz: "Rastvor", formRu: "Раствор",
    quantityUz: "Anpula", quantityRu: "Ампула",
    manufacturer: "Temur med", price: "52 000",
    tagColor: "tag-cyan", bgColor: "#ff9acbbd", pillColor: "#06b6d4",
    image: Asiron, top: false, shape: "capsule",
    indicationsUz: [
    "Oddiy migren, klassik migren, \"gistaminli\" bosh og'rig'i bilan birga kechadigan aralash migrendan iborat bo'lgan birlamchi bosh og'riqlari;",
    "Markaziy va vegetativ asab tizimi patologiyasi, nevritlar, polinevritlar (alkogolli, toksik, infeksiyadan keyingi), diabetik polinevropatiya, nevralgiyalar, ishias, markaziy genezli spastik holatlar, miasteniya, Vernike ensefalopatiyasi, vegetativ nevrozlar, asteniya;",
    "Teri kasalliklari: dermatitlar, neyrodermatitlar, ekssudativ diatez, psoriaz, eritematoz bo'richa, furunkulyoz;",
    "Boshqalar: stomatit, glossit, kolit, spru, ateroskleroz, surunkali alkogolizm, gepatitlar, anemiyalar, intoksikatsiyalar, konyuktivitlar, ko'z yoshlanishi va h.k."
  ],
    indicationsRu: [
    "Первичные головные боли, представляющие собой обыкновенную мигрень, классическую мигрень, сочетанную мигрень с \"гистаминовой\" головной болью;",
    "Патология центральной и вегетативной нервной системы, невриты, полиневриты (алкогольные, токсические, постинфекционные), диабетическая полиневропатия, невралгии, ишиас, спастические состояния центрального генеза, миастения, энцефалопатия Вернике, вегетативные неврозы, астения;",
    "Заболевания кожи: дерматиты, нейродермиты, экссудативный диатез, псориаз, эритематозная волчанка, фурункулез;",
    "Прочие: стоматит, глоссит, колит, спру, атеросклероз, хронический алкоголизм, гепатиты, анемии, интоксикации, конъюнктивиты, слезоточивость и т.д."
  ],
    "dosageUz": [
  {
    "holat": "6 yoshdan 12 yoshgacha bo'lgan bolalarga",
    "doza": "kuniga yoki kunora 1 ml dan (mushak ichiga, kamroq hollarda tomir ichiga)",
    "muddati": "5-10 kun"
  },
  {
    "holat": "12 yoshdan katta bolalar va kattalarga",
    "doza": "kuniga yoki kunora 1-2 ml dan (mushak ichiga, kamroq hollarda tomir ichiga)",
    "muddati": "5-10 kun"
  }
],
    dosageRu: [
  {
    holat: "Детям в возрасте от 6 до 12 лет",
    doza: "по 1 мл в день или через день (внутримышечно, реже внутривенно)",
    muddati: "5-10 дней"
  },
  {
    holat: "Детям старше 12 лет и взрослым",
    doza: "по 1-2 мл в день или через день (внутримышечно, реже внутривенно)",
    muddati: "5-10 дней"
  }
],
    compositionUz: [
    " Nikotinamid (PP vitamini) — 100,0 mg.",
    " Tiamin gidroxloridi (B1 vitamini) — 10,0 mg.",
    " Riboflavin natriy fosfati (B2 vitamini) — 2,0 mg.",
    " Piridoksin gidroxloridi (B6 vitamini) — 10,0 mg."
  ],
    compositionRu: [
    "Никотинамид (витамин РР) — 100,0 мг.",
    "Тиамина гидрохлорид (витамин В1) — 10,0 мг.",
    "Рибофлавина натрия фосфат (витамин В2) — 2,0 мг.",
    "Пиридоксина гидрохлорид (витамин В6) — 10,0 мг."
  ],
    contraindicationsUz: [
    "Faol moddalarga yoki preparatning har qanday boshqa komponentiga yuqori sezuvchanlik;",
    "Yuqori qon bosimida (II-III darajali arterial gipertenziya)."
  ],
    contraindicationsRu: [
    "Повышенная чувствительность к активным веществам или любому другому компоненту препарата;",
    "При повышенном кровяном давлении (артериальная гипертензия II-III степени)."
  ],
  },
  {
    id: 6, slug: "moksifilaks", name: "Moksifilaks", dose: "5ml",
    category: "Kapla",
    categoryUz: "Kapla", categoryRu: "Капла",
    tagUz: "", tagRu: "",
    formUz: "Kapla", formRu: "Капла",
    quantityUz: "5ml", quantityRu: "5ml",
    manufacturer: "Temur med", price: "33 500",
    tagColor: "tag-purple", bgColor: "#faf5ff", pillColor: "#CA5277",
    image: Moksifilaks, top: false, shape: "capsule",
    indicationsUz: ["O'tkir bakterial konyuktivitlar;",
    "Qo'zg'atuvchining sezuvchanligida ko'zning yuzaki bakterial infeksiyalari (blefarokonyuktivit, yuzaki keratit);",
    "Kichik oftalmologik muolajalar va jarohatlardan keyingi infeksiyalar profilaktikasi."
  ],
    indicationsRu: [
    "Острые бактериальные конъюнктивиты;",
    "Поверхностные бактериальные инфекции глаза (блефароконъюнктивит, поверхностный кератит) при чувствительности возбудителя;",
    "Профилактика инфекций после небольших офтальмологических вмешательств и травм."
  ],
    dosageUz: [
  {
    holat: "Kattalar va 1 yoshdan katta bolalar",
    doza: "Kasallangan ko'zning konyunktival qopchasiga har 8 soatda (kuniga 3 marta) 1 tomchidan",
    muddati: "7–10 kun"
  },
  {
    holat: "Muqobil (alternativ) rejim",
    doza: "1-2 tomchidan, kuniga 2 marta",
    muddati: "7-10 kun"
  },
  {
    holat: "Operatsiya yoki shikastlanishdan (travma) keyingi profilaktika",
    doza: "1-2 tomchidan, kuniga 3–4 marta",
    muddati: "3–7 kun"
  },
  {
    holat: "1 yoshgacha bo'lgan bolalar / chaqaloqlar",
    doza: "Faqat mutaxassis shifokor ko'rsatmasi bo'yicha",
    muddati: "Individual"
  }
],
    dosageRu: [
  {
    holat: "Взрослые и дети ≥1 года",
    doza: "1 капля в конъюнктивальный мешок поражённого глаза каждые 8 часов (3 раза в сутки)",
    muddati: "7–10 дней"
  },
  {
    holat: "Альтернативный режим",
    doza: "1-2 капли, 2 раза в сутки",
    muddati: "7-10 дней"
  },
  {
    holat: "Профилактика после операции / травмы",
    doza: "1-2 капли, 3–4 раза в сутки",
    muddati: "3–7 дней"
  },
  {
    holat: "Дети <1 года / новорождённые",
    doza: "Только по назначению специалиста",
    muddati: "Индивидуально"
  }
],
    compositionUz: [
    "Moksiflokshatsin"
  ],
    compositionRu: [
    "Моксифлоксацин"
  ],
    contraindicationsUz: [
    "Moksifloksatsinga, boshqa ftorxinolonlarga yoki preparatning har qanday yordamchi moddalariga ma'lum bo'lgan yuqori sezuvchanlikda qo'llash mumkin emas;",
    "Ko'zning virusli (shu jumladan gerpetik) va zamburug'li infeksiyalarida monoterapiya sifatida qo'llanilmasin;",
    "Yangi tug'ilgan va chala tug'ilgan chaqaloqlarda ehtiyotkorlik bilan qo'llansin;",
    "Homiladorlik va emizish davri — qaror shifokor tomonidan qabul qilinadi."
  ],
    contraindicationsRu: [
    "Противопоказано при известной гиперчувствительности к моксифлоксацину или другим фторхинолонам, а также к любым вспомогательным веществам препарата;",
    "Не применять при вирусных (включая герпетические), грибковых инфекциях глаза как монотерапию;",
    "С осторожностью у новорождённых и недоношенных;",
    "Беременность и кормление грудью — решение принимает врач."
  ],
  },
  {
    id: 7, slug: "Indutsit Rastvor", name: "Indutsit Rastvor", dose: "100 ml",
    category: "Rastvor",
    categoryUz: "Rastvor", categoryRu: "Раствор",
    tagUz: "", tagRu: "",
    formUz: "Rastvor", formRu: "Раствор",
    quantityUz: "100 ml", quantityRu: "100 ml",
    manufacturer: "Temur med", price: "95 000",
    tagColor: "tag-amber", bgColor: "#69d17c85", pillColor: "#eab308",
    image: IndutsitRastvor, top: true, shape: "round",
    indicationsUz: [
    "Bosh miya qon aylanishi buzilishining o'tkir fazasi, bosh miya qon aylanishi buzilishining asoratlari va oqibatlari;",
    "Kalla-bosh miya jarohati va uning oqibatlari;",
    "Degenerativ va qon tomir kelib chiqishiga ega serebral patologiyalar keltirib chiqargan nevrologik buzilishlar (kognitiv, sensitiv, motor);",
    "Kardiomiopatiya, miokardiodistrofiya, YUIK (stenokardiya, o'tkir miokard infarkti, infarktdan keyingi holatlar), SLYUYE (surunkali yurak yetishmovchiligi), yurak lipidozi, ateroskleroz, ritm va o'tkazuvchanlik buzilishlarida;",
    "Nerv anoreksiyasi sindromi, ruhiy kasalliklardagi jismoniy holsizlik (ozib ketish);",
    "Disirkulyator, toksik va travmatik ensefalopatiya."
  ],
    indicationsRu: [
    "Острая фаза нарушений мозгового кровообращения, осложнения и последствия нарушений мозгового кровообращения;",
    "Черепно-мозговая травма и ее последствия;",
    "Неврологические расстройства (когнитивные, сенситивные, моторные), вызванные церебральной патологией дегенеративного и сосудистого происхождения;",
    "При кардиомиопатии, миокардиодистрофии, ИБС (стенокардия, острый инфаркт миокарда, постинфарктные состояния), ХСН, липидозе сердца, атеросклерозе, нарушении ритма и проводимости;",
    "Синдром нервной анорексии, физическое истощение при психических заболеваниях;",
    "Дисциркуляторная, токсическая и травматическая энцефалопатия."
  ],
    dosageUz: [
  {
    holat: "Kattalar uchun tavsiya etilgan doza",
    doza: "Tomir ichiga tomchilab yuborish shaklida kuniga 50 ml dan 200 ml gacha (daqiqasiga 30-60 tomchi)",
    muddati: "Shifokor ko'rsatmasi bo'yicha"
  },
  {
    holat: "Davolash",
    doza: "Kuniga 2 marta 50-100 ml dan (Maksimal kunlik doza - 200 ml)",
    muddati: "Dastlabki 2 hafta"
  },
  {
    holat: "O'tkir va shoshilinch holatlarda",
    doza: "Maksimal terapevtik samaraga dastlabki 24 soat ichida qo'llanilganda erishiladi",
    muddati: "Dastlabki sutka (24 soat) ichida"
  }
],
    dosageRu: [
  {
    holat: "Рекомендуемая доза для взрослых",
    doza: "От 50 мл до 200 мл в сутки в форме капельного вливания (30-60 капель в минуту) внутривенно",
    muddati: "По назначению врача"
  },
  {
    holat: "Лечение",
    doza: "По 50-100 мл 2 раза в сутки (Максимальная суточная доза - 200 мл)",
    muddati: "Первые 2 недели"
  },
  {
    holat: "При острых и неотложных состояниях",
    doza: "Максимальный терапевтический эффект достигается при применении в первые 24 часа",
    muddati: "В первые сутки (24 часа)"
  }
],
    compositionUz: [
    "Sitikolin, ",
    "Levokarnitin "
  ],
    compositionRu: [
    "Цитиколин, ",
    "Левокарнитин "
  ],
    contraindicationsUz: [
    "Preparat komponentlariga yuqori sezuvchanlik;",
    "Parasimpatik asab tizimi tonusining oshishi;",
    "Gipervolemiya, gipernatriyemiya, giperkaliyemiya, giperxloremiya, alkaloz, laktoatsidoz;",
    "Og'ir arterial gipertenziya, dekompensatsiyalangan yurak yetishmovchiligi;",
    "Oliguriya, anuriya;",
    "O'tkir buyrak yetishmovchiligi;",
    "Hujayradan tashqari gipergidratatsiya;",
    "O'pka shishi, bosh miya shishi."
  ],
    contraindicationsRu: [
    "Повышенная чувствительность к компонентам препарата;",
    "Повышенный тонус парасимпатической нервной системы;",
    "Гиперволемия, гипернатриемия, гиперкалиемия, гиперхлоремия, алкалоз, лактоацидоз;",
    "Тяжелая артериальная гипертензия, декомпенсированная сердечная недостаточность;",
    "Олигурия, анурия;",
    "Острая почечная недостаточность;",
    "Внеклеточная гипергидратация;",
    "Отек легких, отек мозга."
  ],
  },
  {
    id: 8, slug: "kvenks", name: "Kveniks", dose: "100 ml",
    category: "Rastvor",
    categoryUz: "Rastvor", categoryRu: "Раствор",
    tagUz: "", tagRu: "",
    formUz: "Rastvor", formRu: "Раствор",
    quantityUz: "100 ml", quantityRu: "100 ml",
    manufacturer: "Temur med", price: "64 000",
    tagColor: "tag-red", bgColor: "#f09bbece", pillColor: "#f57489ad",
    image: kveniks, top: false, shape: "round",
    indicationsUz: [
    "Yurak, bosh miya va periferik tomirlar aterosklerozi, vaqti-vaqti bilan cho'loqlanish;",
    "Diabetik angiopatiya, YUIK (yurakning ishemik kasalligi), arterial gipertenziya;",
    "O'tkir miokard infarkti (OMI) va bosh miya qon aylanishining o'tkir buzilishi (BMQAOB) dan keyingi holatlar;",
    "Kardiomiopatiya, SYUYE (surunkali yurak yetishmovchiligi), giperxolesterinemiya, stenokardiya;",
    "O'pkaning surunkali obstruktiv kasalliklari, interstitsial pnevmoniya;",
    "Idiopatik o'pka gipertenziyasi, surunkali o'pka gipertenziyasi;",
    "Turli etiologiyali o'tkir va surunkali gepatitlar, giperammoniyemiya;",
    "Gipoksik holatlar, astenik holatlar, metabolik alkaloz;",
    "Homiylat rivojlanishining kechikishi va preeklampsiya."
  ],
    indicationsRu: [
    "Атеросклероз сосудов сердца и головного мозга, периферических сосудов, перемежающаяся хромота;",
    "Диабетическая ангиопатия, ИБС (ишемическая болезнь сердца), артериальная гипертензия;",
    "Состояния после ОИМ (острый инфаркт миокарда) и ОНМК (острое нарушение мозгового кровообращения);",
    "Кардиомиопатия, ХСН (хроническая сердечная недостаточность), гиперхолестеринемия, стенокардия;",
    "Хронические обструктивные заболевания легких, интерстициальная пневмония;",
    "Идиопатическая легочная гипертензия, хроническая легочная гипертензия;",
    "Острые и хронические гепатиты различной этиологии, гипераммониемия;",
    "Гипоксические состояния, астенические состояния, метаболический алкалоз;",
    "Задержка развития плода и преэклампсия."
  ],
    dosageUz: [
  {
    holat: "Kattalar (Standart doza)",
    doza: "Tomir ichiga tomchilab: dastlabki 10-15 daqiqa davomida daqiqasiga 10 tomchidan, keyin daqiqasiga 30 tomchigacha oshiriladi. Kunlik doza — 100 ml.",
    muddati: "Shifokor ko'rsatmasi bo'yicha"
  },
  {
    holat: "Markaziy va periferik tomirlardagi og'ir qon aylanish yetishmovchiligida (НК), intoksikatsiya, gipoksiya, asteniya holatlarida",
    doza: "Dozyani kuniga 200 ml gacha oshirish mumkin (tomir ichiga tomchilab)",
    muddati: "Kasallikning og'ir davrida"
  },
  {
    holat: "12 yoshgacha bo'lgan bolalarga",
    doza: "Kuniga tana vaznining har 1 kg uchun 5-10 ml dan (tomir ichiga tomchilab)",
    muddati: "Individual"
  }
],
    dosageRu: [
  {
    holat: "Взрослые (Стандартная доза)",
    doza: "Внутривенно капельно: первые 10-15 мин со скоростью 10 капель в минуту, затем до 30 капель в минуту. Суточная доза — 100 мл.",
    muddati: "По назначению врача"
  },
  {
    holat: "При тяжелых НК в центральных и периферических сосудах, интоксикации, гипоксии, астении",
    doza: "Дозу можно увеличить до 200 мл в сутки (внутривенно капельно)",
    muddati: "В период обострения"
  },
  {
    holat: "Детям до 12 лет",
    doza: "5-10 мл на 1 кг массы тела в сутки (внутривенно капельно)",
    muddati: "Индивидуально"
  }
],
    compositionUz: [
    " Azot oksidi (NO) — tomir endoteliysining «yuzi»; ",
    " L-arginin — NO sintezi uchun yagona substrat; ",
    " Preparat tarkibida L-argininning optimal sutkalik konsentratsiyasi mavjud. "
  ],
    compositionRu: [
    " Оксид азота (NO) — «лицо» эндотелия сосудов; ",
    " L-аргинин — единственный субстрат для синтеза NO; ",
    " В препарате содержится оптимальная суточная концентрация L-аргинина. "
  ],
    contraindicationsUz: [
    "Preparatga yuqori sezuvchanlik;",
    "Buyrak funksiyasining og'ir buzilishlari;",
    "Giperxloremik atsidoz;",
    "Anamnezda allergik reaksiyalar;",
    "Kaliy tejovchi diuretiklar qo'llanilishi;",
    "3 yoshgacha bo'lgan bolalar."
  ],
    contraindicationsRu: [
    "Повышенная чувствительность к препарату;",
    "Тяжелые нарушения функции почек;",
    "Гиперхлоремический ацидоз;",
    "Аллергические реакции в анамнезе;",
    "Применение калийсберегающих диуретиков;",
    "Дети до 3 лет."
  ]
  },
  {
    id: 9, slug: "tiristar", name: "Tiristar", dose: "22 ml",
    category: "Inyeksiya",
    categoryUz: "Inyeksiya", categoryRu: "инъекций",
    tagUz: "", tagRu: "",
    formUz: "Inyeksiya", formRu: "инъекций",
    quantityUz: "22 ml", quantityRu: "22 ml",
    manufacturer: "Temur med", price: "40   000",
    tagColor: "tag-red", bgColor: "#c7ade9d0", pillColor: "#f57489ad",
    image: tirista, top: false, shape: "round",
    indicationsUz: [
    "Eroziv gastroezofageal reflyuks kasalligini (GERK) davolash;",
    "Peptik yaralarni (me'da va o'nikki barmoqli ichak yaralarini) davolash va bitishi;",
    "Helicobacter pylori'ni eradikatsiya qilish (yo'qotish) uchun majmuaviy terapiya;",
    "Gipersekretsiya sindromlarida davolash va tutib turuvchi terapiya;",
    "Uzoq vaqt davomida NOVP (nosteroid yallig'lanishga qarshi preparatlar) oladigan pasientlarda yara kasalligining profilaktikasi."
  ],
    indicationsRu: [
    "Лечение эрозивной гастроэзофагеальной рефлюксной болезни (ГЭРБ);",
    "Лечение и заживление пептических язв (желудка и двенадцатиперстной кишки);",
    "Комбинированная терапия для эрадикации Helicobacter pylori;",
    "Лечение и поддерживающая терапия при синдромах гиперсекреции;",
    "Профилактика язвенной болезни у пациентов, получающих длительную терапию НПВП (нестероидными противовоспалительными препаратами)."
  ],
    dosageUz: [
  {
    holat: "Eroziv GERB (Me'da-qizilo'ngach reflyuks kasalligi)",
    doza: "20 mg tomir ichiga (t/i) kuniga 1 marta; og'ir kechganda — 20 mg t/i kuniga 2 marta",
    muddati: "Shifokor ko'rsatmasi bo'yicha"
  },
  {
    holat: "Duodenal yara (O'nikki barmoq ichak yarasi)",
    doza: "20 mg tomir ichiga (t/i) kuniga 1 marta",
    muddati: "4 hafta"
  },
  {
    holat: "Gastral yara (Me'da yarasi)",
    doza: "20 mg tomir ichiga (t/i) kuniga 1 marta",
    muddati: "4-8 hafta (bitishiga qarab)"
  },
  {
    holat: "H. pylori eradikatsiyasi (bakteriyaga qarshi davolash)",
    doza: "20 mg tomir ichiga (t/i) kuniga 2 marta antibiotiklar bilan birga (mahalliy tavsiyalarga muvofiq)",
    muddati: "7-14 kun"
  },
  {
    holat: "Gipersekresiya sindromi (Zollinger-Ellison sindromi)",
    doza: "Individual ravishda; boshlang'ich umumiy doza yuqoriroq bo'lishi mumkin (masalan, kuniga 40-60 mg va undan ko'p), klinik natija va kislotalilik darajasiga qarab o'zgartiriladi",
    muddati: "Individual sxema bo'yicha"
  }
],
    dosageRu: [
  {
    holat: "Эрозивный ГЭРБ",
    doza: "20 мг внутривенно (в/в) 1 раз в сутки; при тяжёлом течении — 20 мг в/в 2 раза в сутки",
    muddati: "По назначению врача"
  },
  {
    holat: "Дуоденальная язва",
    doza: "20 мг внутривенно (в/в) 1 раз в сутки",
    muddati: "4 недели"
  },
  {
    holat: "Гастральная язва",
    doza: "20 мг внутривенно (в/в) 1 раз в сутки",
    muddati: "4-8 недель (в зависимости от заживления)"
  },
  {
    holat: "Эрадикация H. pylori",
    doza: "20 мг внутривенно (в/в) 2 раза в сутки в сочетании с антибиотиками (в соответствии с локальными рекомендациями)",
    muddati: "7-14 дней"
  },
  {
    holat: "Синдром гиперсекреции (Золлингера-Эллисона)",
    doza: "Индивидуально; стартовая суммарная доза может быть выше (напр., 40-60 мг/сут и более), корректируется по клиническому ответу и уровню кислотности",
    muddati: "Индивидуально"
  }
],
    compositionUz: [
      "Rabeprazol natriy"
    ],
    compositionRu: [
      "Рабепразол натрия"
  ],
    contraindicationsUz: [
    
    "Rabeprazolga yoki preparatning har qanday komponentiga yuqori sezuvchanlik (allergiya);",
    "Rilpivirin bilan birga qo'llash (taqiqlanadi — me'da pH qiymati oshganda rilpivirinning samaradorligi kamayishi mumkin)."
  
  ],
    contraindicationsRu: [
    "Повышенная чувствительность (аллергия) к рабепразолу или любому компоненту препарата;",
    "Совместное применение с рилпивирином (противопоказано — снижение эффективности рилпивирина возможно при повышении рН желудка)."
  ],
  },
  {
    id: 10, slug: "salvita", name: "Salvita", dose: "100 ml",
    category: "Rastvor",
    categoryUz: "Rastvor", categoryRu: "Раствор",
    tagUz: "", tagRu: "",
    formUz: "Rastvor", formRu: "Раствор",
    quantityUz: "100ml", quantityRu: "100 мl",
    manufacturer: "Temur med", price: "74 000",
    tagColor: "tag-green", bgColor: "#f0fdf4", pillColor: "#10b981",
    image: Salvita, top: false, shape: "oval",
    indicationsUz:[
    "Turli kelib chiqishiga ega bo'lgan o'tkir va surunkali jigar kasalliklari (virusli gepatitlar, jigarning toksik va alkogolli shikastlanishlari, yog'li gepatoz, jigar sirrozi);",
    "Dermatologik kasalliklar: ekzema, dermatit, eshakemi, toksidermiya, psoriaz, alopetsiya (soch to'kilishi), vitiligo;",
    "Me'da-ichak trakti a'zolari kasalliklarini (me'da yarasi, gastrit, o'nikki barmoqli ichak yarasi, enterit, enterokolit) majmuaviy davolashda;",
    "Operatsiyadan keyingi davrda jigar buzilishlarining profilaktikasi maqsadida, onkologik kasalliklarda nur va kimyoterapiya vaqtida hamda ftiziatriyada majmuaviy davolash tarkibida;",
    "Stomatitlar;",
    "Surunkali pankreatit."
  ],
    indicationsRu: [
    "Острые и хронические заболевания печени различного генеза (вирусные гепатиты, токсические и алкогольные поражения печени, жировой гепатоз, цирроз печени);",
    "Дерматологические заболевания: экзема, дерматит, крапивница, токсидермия, псориаз, алопеция, витилиго;",
    "В комплексном лечении заболеваний органов желудочно-кишечного тракта (язва желудка, гастрит, язва 12-перстной кишки, энтерит, энтероколит);",
    "В комплексном лечении с целью профилактики печеночных нарушений в послеоперационном периоде, при лучевой и химиотерапии онкологических заболеваний и во фтизиатрии;",
    "Стоматиты;",
    "Хронический панкреатит."
  ],
    dosageUz: [
  {
    holat: "Standart rejim (Patologiya va bemor holatiga qarab)",
    doza: "Tomir ichiga, sekin, tomchilab: kuniga bir marta 100-200 ml dan",
    muddati: "Shifokor tomonidan belgilanadi"
  },
  {
    holat: "Maksimal ehtiyoj tugʻilganda",
    doza: "Maksimal sutkalik doza 200 ml dan oshmasligi kerak (tomir ichiga tomchilab)",
    muddati: "Individual sxema bo'yicha"
  }
],
   dosageRu: [
  {
    holat: "Стандартный режим (В зависимости от патологии)",
    doza: "Внутривенно, медленно, капельно: 100-200 мл один раз в день",
    muddati: "Определяется врачом"
  },
  {
    holat: "При максимальной потребности",
    doza: "Максимальная суточная доза не должна превышать 200 мл (внутривенно капельно)",
    muddati: "Индивидуально"
  }
],
    compositionUz: [
    "100 ml eritma tarkibi: ",
    "Monoammoniy glitsirrizinati — 80 mg; ",
    "Glitsin — 800 mg; ",
    "L-sistein gidroxloridi — 60 mg. "
  ],
    compositionRu: [
    "Состав на 100 мл раствора:",
    "Моноаммония глицирризинат — 80 мг;",
    "Глицин — 800 мг;",
    "L-цистеина гидрохлорид — 60 мг."
  ],
    contraindicationsUz: [
    "Ushbu preparatning har qanday komponentiga yuqori sezuvchanlik;",
    "Og'ir gipoglikemiya va gipernatriyemiyasi bo'lgan pasientlar;",
    "Yuqori qon bosimi, yurak yetishmovchiligi bo'lgan pasientlar;",
    "Buyrak yetishmovchiligi bo'lgan pasientlar;",
    "Homiladorlik va laktatsiya davrida qo'llanilishi: homiladorlik va laktatsiya davrida preparatni qo'llash taqiqlanadi (samaradorligi va xavfsizligi bo'yicha ma'lumotlar yetarli emas);",
    "Bolalarda qo'llanilishi: taqiqlanadi (samaradorligi va xavfsizligi bo'yicha ma'lumotlar yetarli emas)."
  ],
    contraindicationsRu:[
    "Гиперчувствительность к какому-либо из компонентов данного препарата;",
    "Пациенты с тяжелой гипогликемией, гипернатриемией;",
    "Высокое кровяное давление, пациенты с сердечной недостаточностью;",
    "Пациенты с почечной недостаточностью;",
    "Применение в период беременности и лактации: препарат противопоказан к применению при беременности и в период лактации (данных по эффективности и безопасности недостаточно);",
    "Применение детям: противопоказано (данных по эффективности и безопасности недостаточно)."
  ],
  },
];

// Drug image storage key
export const DRUG_IMAGES_KEY = "velta_drug_images";

export function getDrugImages() {
  try {
    const stored = localStorage.getItem(DRUG_IMAGES_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch { return {}; }
}

export function saveDrugImage(drugId, dataUrl) {
  const imgs = getDrugImages();
  imgs[drugId] = dataUrl;
  localStorage.setItem(DRUG_IMAGES_KEY, JSON.stringify(imgs));
}

export function removeDrugImage(drugId) {
  const imgs = getDrugImages();
  delete imgs[drugId];
  localStorage.setItem(DRUG_IMAGES_KEY, JSON.stringify(imgs));
}

export const testimonials = [
  { id: 1, nameUz: "Otabek Karimov", nameRu: "Отабек Каримов", roleUz: "Apteka mutaxassisi", roleRu: "Специалист аптеки", avatar: "OK", bg: "#3b82f6", textUz: "Velta mahsulotlari sifati va narxi jihatidan eng maqbul tanlov. Mijozlarimiz doimo mamnun.", textRu: "Продукты Velta — оптимальный выбор по качеству и цене. Клиенты всегда довольны." },
  { id: 2, nameUz: "Nilufar Yusupova", nameRu: "Нилуфар Юсупова", roleUz: "Klinika direktori", roleRu: "Директор клиники", avatar: "NY", bg: "#10b981", textUz: "Mijozlarimizga Velta dorilarini tavsiya etamiz. Sifati va ishonchlilik darajasi yuqori.", textRu: "Рекомендуем препараты Velta — высокое качество и надёжность." },
  { id: 3, nameUz: "Sherzod Abdullayev", nameRu: "Шерзод Абдуллаев", roleUz: "Umumiy amaliyot shifokori", roleRu: "Врач общей практики", avatar: "SA", bg: "#f59e0b", textUz: "Xalqaro standartlarda ishlab chiqarilgan Velta dorisi bemorlarimga muvaffaqiyatli qo'llaniladi.", textRu: "Препараты Velta по международным стандартам успешно применяю у пациентов." },
];

export const certifications = [
  { id: 1, name: "GMP", fullUz: "Yaxshi Ishlab Chiqarish Amaliyoti", fullRu: "Надлежащая производственная практика", yearUz: "2021-yildan", yearRu: "С 2021 года" },
  { id: 2, name: "ISO 9001", fullUz: "Sifat menejment tizimi", fullRu: "Система менеджмента качества", yearUz: "2022-yildan", yearRu: "С 2022 года" },
  { id: 3, name: "ISO 13485", fullUz: "Tibbiy buyumlar sifati", fullRu: "Качество медицинских изделий", yearUz: "2024-yildan", yearRu: "С 2024 года" },
  { id: 4, name: "WHO‑PQ", fullUz: "JSST prekvlifikatsiyasi", fullRu: "Преквалификация ВОЗ", yearUz: "2026-yildan", yearRu: "С 2026 года" },
];

export const newsItems = [
  { id: 1, date: "2026-04-15", titleUz: "Velta yangi antibiotiklar seriyasini taqdim etdi", titleRu: "Velta представила новую серию антибиотиков", excerptUz: "Samarqanddagi zavodimizda ishlab chiqarilgan yangi keng spektrli antibiotiklar seriyasi rasman taqdim etildi.", excerptRu: "Новая серия антибиотиков широкого спектра действия официально представлена на рынке.", tag: "Yangilik", tagColor: "tag-blue" },
  { id: 2, date: "2026-03-20", titleUz: "ISO 13485 sertifikati yangilandi", titleRu: "Сертификат ISO 13485 обновлён", excerptUz: "Velta zavodi ISO 13485:2016 sertifikatini muvaffaqiyatli yangiladi.", excerptRu: "Завод Velta успешно подтвердил сертификат ISO 13485:2016.", tag: "Sertifikat", tagColor: "tag-green" },
  { id: 3, date: "2026-02-10", titleUz: "Pharmexpo 2026 ko'rgazmasida ishtirok", titleRu: "Участие в выставке Pharmexpo 2026", excerptUz: "Velta Toshkentda bo'lib o'tgan xalqaro farmatsevtika ko'rgazmasida ishtiroq etdi.", excerptRu: "Velta приняла участие в международной фармацевтической выставке в Ташкенте.", tag: "Tadbir", tagColor: "tag-amber" },
  { id: 4, date: "2026-01-05", titleUz: "Yangi Multivit Velta Complex taqdim etildi", titleRu: "Представлен новый Multivit Velta Complex", excerptUz: "12 ta vitamini va mineraldan iborat yangi kompleks mahsulot taqdim etildi.", excerptRu: "Представлен новый комплекс из 12 витаминов и минералов.", tag: "Mahsulot", tagColor: "tag-purple" },
];
