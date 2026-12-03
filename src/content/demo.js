// The hero "mission control" feed. Each event is one incoming WhatsApp
// message + assistant reply + a dashboard entry. Sample data only.

export const demoStart = { orders: 39, received: 169700, pending: 33250 };
export const demoFinal = { orders: 41, received: 186400, pending: 22900 };

export const demoEvents = [
  {
    name: 'Ayesha',
    msg: 'Black kurta M size available hai?',
    reply: 'Ji, Rs 3,450 \u2014 kal dispatch hoga.',
    entry: 'Order #1042 \u00b7 black kurta',
    amount: 3450,
    status: 'COD',
    type: 'warn',
    minutes: 7,
    delta: { orders: 1, received: 0, pending: 3450 },
  },
  {
    name: 'Bilal Traders',
    msg: 'Payment bhej di, invoice 318.',
    reply: 'Shukriya, Rs 12,500 received.',
    entry: 'Invoice #318 paid',
    amount: 12500,
    status: 'Received',
    type: 'ok',
    minutes: 6,
    delta: { orders: 0, received: 12500, pending: -12500 },
  },
  {
    name: 'Usman',
    msg: 'Lawn 3 piece stock hai?',
    reply: 'Ji, 4 colours available.',
    entry: 'Stock question',
    amount: null,
    status: 'Answered',
    type: 'muted',
    minutes: 8,
    delta: { orders: 0, received: 0, pending: 0 },
  },
  {
    name: 'Hina',
    msg: 'Kal wala order confirm hai.',
    reply: 'Shukriya! Aaj dispatch hoga.',
    entry: 'Order #1039 confirmed',
    amount: 2900,
    status: 'Confirmed',
    type: 'ok',
    minutes: 6,
    delta: { orders: 1, received: 0, pending: 2900 },
  },
  {
    name: 'Kamran',
    msg: 'Order 1036 payment kar diya.',
    reply: 'Mil gaya, Rs 4,200 received.',
    entry: 'Order #1036 paid',
    amount: 4200,
    status: 'Received',
    type: 'ok',
    minutes: 7,
    delta: { orders: 0, received: 4200, pending: -4200 },
  },
  {
    name: 'Sara',
    msg: 'Size L chota hai, exchange?',
    reply: 'Ji, Sana baat karengi.',
    entry: 'Exchange \u2192 Sana',
    amount: null,
    status: 'With staff',
    type: 'muted',
    minutes: 9,
    delta: { orders: 0, received: 0, pending: 0 },
  },
];
