// Каталог. В реальном проекте эти данные пришли бы с сервера (fetch).
export const categories = [
  { id: 'all', title: 'Все' },
  { id: 'espresso', title: 'Эспрессо' },
  { id: 'filter', title: 'Альтернатива' },
  { id: 'dessert', title: 'Десерты' },
];

export const products = [
  { id: 1, name: 'Бразилия Сантос', category: 'espresso', notes: 'Шоколад, орех, карамель', price: 690, unit: '250 г', popularity: 98, badge: 'Хит' },
  { id: 2, name: 'Колумбия Супремо', category: 'espresso', notes: 'Какао, красное яблоко', price: 750, unit: '250 г', popularity: 80 },
  { id: 3, name: 'Смесь «Утро»', category: 'espresso', notes: 'Молочный шоколад, печенье', price: 620, unit: '250 г', popularity: 91 },
  { id: 4, name: 'Эфиопия Иргачефф', category: 'filter', notes: 'Жасмин, бергамот, персик', price: 890, unit: '250 г', popularity: 87, badge: 'Новинка' },
  { id: 5, name: 'Кения АА', category: 'filter', notes: 'Чёрная смородина, грейпфрут', price: 940, unit: '250 г', popularity: 64 },
  { id: 6, name: 'Руанда Нянза', category: 'filter', notes: 'Красный чай, клюква', price: 860, unit: '250 г', popularity: 58 },
  { id: 7, name: 'Баскский чизкейк', category: 'dessert', notes: 'Сливочный, карамельная корочка', price: 320, unit: 'кусок', popularity: 76 },
  { id: 8, name: 'Морковный торт', category: 'dessert', notes: 'Грецкий орех, крем-чиз', price: 290, unit: 'кусок', popularity: 70 },
  { id: 9, name: 'Канеле', category: 'dessert', notes: 'Ваниль, ром', price: 180, unit: 'шт', popularity: 52 },
];
