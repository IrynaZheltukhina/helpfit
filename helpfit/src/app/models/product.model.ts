export interface Product {
  id: number;
  name: string;
  size: string;
  gender: string;
  season: string;
  category: string;
  image: string;
  favorite: boolean;
}

export const PRODUCTS: Product[] = [
  { id:1,  name:'Зимова куртка',    size:'Розмір M',  gender:'Жіноча',   season:'Зима',     category:'Верхній одяг',  image:'https://picsum.photos/seed/coat1/320/400',   favorite:false },
  { id:2,  name:'Светр вовняний',   size:'Розмір L',  gender:'Чоловіча', season:'Зима',     category:'Повсякденний',  image:'https://picsum.photos/seed/sweat2/320/400',  favorite:true  },
  { id:3,  name:'Чоботи',           size:'Розмір 42', gender:'Чоловіча', season:'Зима',     category:'Взуття',        image:'https://picsum.photos/seed/boots3/320/400',  favorite:false },
  { id:4,  name:'Дитяча куртка',    size:'Розмір 110',gender:'Хлопцям',  season:'Осінь',    category:'Дитячий одяг',  image:'https://picsum.photos/seed/child4/320/400',  favorite:false },
  { id:5,  name:'Плаття',           size:'Розмір XS', gender:'Жіноча',   season:'Літо',     category:'Повсякденний',  image:'https://picsum.photos/seed/dress5/320/400',  favorite:false },
  { id:6,  name:'Сорочка',          size:'Розмір M',  gender:'Чоловіча', season:'Весна',    category:'Повсякденний',  image:'https://picsum.photos/seed/shirt6/320/400',  favorite:false },
  { id:7,  name:'Зимова куртка',    size:'Розмір M',  gender:'Жіноча',   season:'Зима',     category:'Верхній одяг',  image:'https://picsum.photos/seed/coat7/320/400',   favorite:false },
  { id:8,  name:'Зимова куртка',    size:'Розмір S',  gender:'Жіноча',   season:'Зима',     category:'Верхній одяг',  image:'https://picsum.photos/seed/coat8/320/400',   favorite:false },
  { id:9,  name:'Кросівки',         size:'Розмір 38', gender:'Жіноча',   season:'Весна',    category:'Взуття',        image:'https://picsum.photos/seed/sneak9/320/400',  favorite:true  },
  { id:10, name:'Джинси',           size:'Розмір M',  gender:'Жіноча',   season:'Демісезон',category:'Повсякденний',  image:'https://picsum.photos/seed/jeans10/320/400', favorite:false },
  { id:11, name:'Дитячий светр',    size:'Розмір 122',gender:'Дівчатам', season:'Осінь',    category:'Дитячий одяг',  image:'https://picsum.photos/seed/csw11/320/400',   favorite:false },
  { id:12, name:'Пуховик',          size:'Розмір L',  gender:'Чоловіча', season:'Зима',     category:'Верхній одяг',  image:'https://picsum.photos/seed/down12/320/400',  favorite:false },
];
