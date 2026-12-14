// All facts come from veon/client.json and audit/screens/ (client's own site). Nothing invented here.

export type CentreId = "korsh" | "lend";

export interface Phone { display: string; tel: string; }

export interface Centre {
  id: CentreId;
  name: string;
  short: string;
  street: string;
  address: string;
  hours: { days: string; time: string }[];
  phones: Phone[];
  email: string;
  areas: string;
  viber?: string;
  mapQuery: string;
}

const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const centres: Record<CentreId, Centre> = {
  korsh: {
    id: "korsh",
    name: "Репродуктологічний центр",
    short: "Коршинського, 11",
    street: "вул. І. Коршинського, 11",
    address: "м. Ужгород, вул. І. Коршинського, 11",
    hours: [
      { days: "Пн–Пт", time: "08:00–18:00" },
      { days: "Сб", time: "09:00–14:00" },
      { days: "Нд", time: "вихідний" },
    ],
    phones: [
      { display: "050 938-78-08", tel: "+380509387808" },
      { display: "096 768-78-08", tel: "+380967687808" },
    ],
    email: "reproductology@plusmed.ua",
    areas: "Безпліддя, ЕКЗ, державна програма лікування безпліддя",
    viber: "viber://chat?number=+380509387808",
    mapQuery: map("Ужгород, вулиця Коршинського, 11"),
  },
  lend: {
    id: "lend",
    name: "Алергологічний центр",
    short: "Лендьєла, 4а",
    street: "вул. В. Лендьєла, 4а",
    address: "м. Ужгород, вул. В. Лендьєла, 4а",
    hours: [
      { days: "Пн–Пт", time: "09:00–17:00" },
      { days: "Сб", time: "09:00–14:00" },
      { days: "Нд", time: "вихідний" },
    ],
    phones: [
      { display: "050 341-94-64", tel: "+380503419464" },
      { display: "067 323-42-62", tel: "+380673234262" },
    ],
    email: "allergology@plusmed.ua",
    areas: "Алергологія дітей і дорослих, педіатрія, сімейні лікарі",
    mapQuery: map("Ужгород, вулиця Лендьєла, 4а"),
  },
};

export const messenger = "https://m.me/plusmed.uzg";

export const socials = [
  { name: "Facebook", href: "https://www.facebook.com/plusmed.uzg/" },
  { name: "Instagram", href: "https://www.instagram.com/plus_med_uzh/" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCmPcpPEHVEg3PBdnDc4_H3Q" },
];

export interface Doctor {
  slug: string;
  surname: string;
  names: string;
  role: string;
  centre: CentreId;
  widths: number[];
}

export const doctors: Doctor[] = [
  { slug: "skrypynets", surname: "Скрипинець", names: "Валерія Габорівна", role: "Лікар-акушер-гінеколог, репродуктолог, лікар УЗД", centre: "korsh", widths: [240, 392] },
  { slug: "kushnirevych", surname: "Кушніревич", names: "Ярослав Ярославович", role: "Лікар-акушер-гінеколог, репродуктолог, лікар УЗД", centre: "korsh", widths: [240, 440] },
  { slug: "lyakh", surname: "Лях", names: "Олеся Василівна", role: "Лікар-акушер-гінеколог", centre: "korsh", widths: [240, 520] },
  { slug: "buleza", surname: "Булеза", names: "Богдана Ярославівна", role: "Лікар-алерголог, лікар-імунолог, PhD", centre: "lend", widths: [240, 400, 640, 795] },
  { slug: "chepizhenko", surname: "Чепіженко", names: "Ігор Володимирович", role: "Лікар загальної практики – сімейний лікар, лікар-алерголог", centre: "lend", widths: [240, 400, 640, 800] },
  { slug: "yamkova", surname: "Ямкова", names: "Наталія Михайлівна", role: "Лікар-педіатр, лікар УЗД", centre: "lend", widths: [240, 400, 640, 800] },
  { slug: "varvarynets", surname: "Варваринець", names: "Антоніна Василівна", role: "Лікар-терапевт, лікар-ендокринолог, дієтолог", centre: "lend", widths: [240, 400, 640, 800] },
];

export const prices: { name: string; centre: CentreId | "both"; sum: string }[] = [
  { name: "Первинна консультація гінеколога-репродуктолога", centre: "korsh", sum: "1010" },
  { name: "УЗД матки та придатків", centre: "both", sum: "1150" },
  { name: "Запліднення IVF", centre: "korsh", sum: "9630" },
  { name: "Первинний прийом алерголога-імунолога", centre: "lend", sum: "1000" },
  { name: "Загальна інгаляційна панель", centre: "lend", sum: "1420" },
];
