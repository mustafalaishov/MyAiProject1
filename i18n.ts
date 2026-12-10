import type { Locale } from "./constants";
type Dict = Record<string, string>;
const az: Dict = {
  home:"Ana səhifə", listings:"Elanlar", post:"Pulsuz elan ver", favorites:"Seçilmişlər", login:"Daxil ol", register:"Qeydiyyat", logout:"Çıxış",
  heroTitle:"Yerli elanlar — birbaşa zəng", search:"Axtar", keyword:"Açar söz", allRegions:"Bütün bölgələr", allCategories:"Bütün kateqoriyalar",
  how:"Necə işləyir", s1:"Şəkil çək", s2:"Qiymət qoy", s3:"Birbaşa zəng al", latest:"Son elanlar", more:"Daha çox göstər",
  whyUs:"Niyə biz", why1:"Komissiya yoxdur", why2:"Birbaşa telefon və WhatsApp", why3:"Yerli bölgələr", terms:"İstifadə şərtləri", privacy:"Məxfilik siyasəti",
  call:"Zəng et", whatsapp:"WhatsApp", showPhone:"Nömrəni göstər", minPrice:"Min qiymət", maxPrice:"Maks qiymət", type:"Növ", condition:"Vəziyyət", category:"Kateqoriya", region:"Bölgə", sort:"Sıralama",
  SALE:"Satılır", WANTED:"Alınır", NEW:"Yeni", LIKE_NEW:"Yeni kimi", USED:"İşlənmiş", GEL:"₾", USD:"$",
  newest:"Ən yeni", oldest:"Ən köhnə", price_asc:"Qiymət ↑", price_desc:"Qiymət ↓", title:"Başlıq", description:"Təsvir", price:"Qiymət", originalPrice:"Köhnə qiymət", currency:"Valyuta", phone:"Telefon",
  photos:"Şəkillər", addPhotos:"Şəkil əlavə et", submit:"Dərc et", saving:"Gözləyin...", email:"E-poçt", password:"Şifrə", firstName:"Ad", lastName:"Soyad",
  noResults:"Nəticə tapılmadı", prev:"Əvvəlki", next:"Növbəti", markSold:"Satıldı", del:"Sil", confirmDel:"Silinsin?", seller:"Satıcı", loginRequired:"Əvvəlcə daxil olun", success:"Uğurlu", error:"Xəta baş verdi",
  hasAccount:"Hesabınız var?", noAccount:"Hesabınız yoxdur?", passHint:"Ən azı 10 simvol, böyük/kiçik hərf və rəqəm", contact:"Əlaqə", moveLeft:"←", remove:"✕", delivery:"Çatdırılma",
};
const ka: Dict = {
  home:"მთავარი", listings:"განცხადებები", post:"უფასო განცხადება", favorites:"ფავორიტები", login:"შესვლა", register:"რეგისტრაცია", logout:"გასვლა",
  heroTitle:"ადგილობრივი განცხადებები — პირდაპირი ზარი", search:"ძებნა", keyword:"საკვანძო სიტყვა", allRegions:"ყველა რეგიონი", allCategories:"ყველა კატეგორია",
  how:"როგორ მუშაობს", s1:"გადაიღე ფოტო", s2:"მიუთითე ფასი", s3:"მიიღე პირდაპირი ზარი", latest:"ბოლო განცხადებები", more:"მეტის ნახვა",
  whyUs:"რატომ ჩვენ", why1:"საკომისიო არ არის", why2:"პირდაპირი ტელეფონი და WhatsApp", why3:"ადგილობრივი რეგიონები", terms:"გამოყენების პირობები", privacy:"კონფიდენციალურობა",
  call:"დარეკვა", whatsapp:"WhatsApp", showPhone:"ნომრის ჩვენება", minPrice:"მინ. ფასი", maxPrice:"მაქს. ფასი", type:"ტიპი", condition:"მდგომარეობა", category:"კატეგორია", region:"რეგიონი", sort:"დალაგება",
  SALE:"იყიდება", WANTED:"ვყიდულობ", NEW:"ახალი", LIKE_NEW:"ახლის მსგავსი", USED:"ნახმარი", GEL:"₾", USD:"$",
  newest:"უახლესი", oldest:"უძველესი", price_asc:"ფასი ↑", price_desc:"ფასი ↓", title:"სათაური", description:"აღწერა", price:"ფასი", originalPrice:"ძველი ფასი", currency:"ვალუტა", phone:"ტელეფონი",
  photos:"ფოტოები", addPhotos:"ფოტოს დამატება", submit:"გამოქვეყნება", saving:"მოიცადეთ...", email:"ელფოსტა", password:"პაროლი", firstName:"სახელი", lastName:"გვარი",
  noResults:"შედეგი ვერ მოიძებნა", prev:"წინა", next:"შემდეგი", markSold:"გაყიდულია", del:"წაშლა", confirmDel:"წაიშალოს?", seller:"გამყიდველი", loginRequired:"ჯერ შედით სისტემაში", success:"წარმატება", error:"მოხდა შეცდომა",
  hasAccount:"უკვე გაქვთ ანგარიში?", noAccount:"არ გაქვთ ანგარიში?", passHint:"მინიმუმ 10 სიმბოლო, დიდი/პატარა ასო და ციფრი", contact:"კონტაქტი", moveLeft:"←", remove:"✕", delivery:"მიწოდება",
};
const ru: Dict = {
  home:"Главная", listings:"Объявления", post:"Подать бесплатно", favorites:"Избранное", login:"Войти", register:"Регистрация", logout:"Выйти",
  heroTitle:"Местные объявления — прямой звонок", search:"Поиск", keyword:"Ключевое слово", allRegions:"Все регионы", allCategories:"Все категории",
  how:"Как это работает", s1:"Сделайте фото", s2:"Укажите цену", s3:"Получайте звонки", latest:"Свежие объявления", more:"Показать ещё",
  whyUs:"Почему мы", why1:"Без комиссий", why2:"Прямой телефон и WhatsApp", why3:"Местные регионы", terms:"Условия использования", privacy:"Конфиденциальность",
  call:"Позвонить", whatsapp:"WhatsApp", showPhone:"Показать номер", minPrice:"Цена от", maxPrice:"Цена до", type:"Тип", condition:"Состояние", category:"Категория", region:"Регион", sort:"Сортировка",
  SALE:"Продаю", WANTED:"Куплю", NEW:"Новое", LIKE_NEW:"Как новое", USED:"Б/у", GEL:"₾", USD:"$",
  newest:"Новые", oldest:"Старые", price_asc:"Цена ↑", price_desc:"Цена ↓", title:"Заголовок", description:"Описание", price:"Цена", originalPrice:"Старая цена", currency:"Валюта", phone:"Телефон",
  photos:"Фото", addPhotos:"Добавить фото", submit:"Опубликовать", saving:"Подождите...", email:"Эл. почта", password:"Пароль", firstName:"Имя", lastName:"Фамилия",
  noResults:"Ничего не найдено", prev:"Назад", next:"Далее", markSold:"Продано", del:"Удалить", confirmDel:"Удалить?", seller:"Продавец", loginRequired:"Сначала войдите", success:"Готово", error:"Произошла ошибка",
  hasAccount:"Есть аккаунт?", noAccount:"Нет аккаунта?", passHint:"Минимум 10 символов, заглавная, строчная и цифра", contact:"Контакты", moveLeft:"←", remove:"✕", delivery:"Доставка",
};
const regions: Record<Locale, Dict> = {
  az: { marneuli:"Marneuli", bolnisi:"Bolnisi", gardabani:"Qardabani", rustavi:"Rustavi", dmanisi:"Dmanisi", tetritskaro:"Tetritskaro", tsalka:"Tsalka", tbilisi:"Tbilisi", other:"Digər bölgələr" },
  ka: { marneuli:"მარნეული", bolnisi:"ბოლნისი", gardabani:"გარდაბანი", rustavi:"რუსთავი", dmanisi:"დმანისი", tetritskaro:"თეთრიწყარო", tsalka:"წალკა", tbilisi:"თბილისი", other:"სხვა რეგიონები" },
  ru: { marneuli:"Марнеули", bolnisi:"Болниси", gardabani:"Гардабани", rustavi:"Рустави", dmanisi:"Дманиси", tetritskaro:"Тетрицкаро", tsalka:"Цалка", tbilisi:"Тбилиси", other:"Другие регионы" },
};
const cats: Record<Locale, Dict> = {
  az: { vehicles:"Nəqliyyat", realestate:"Daşınmaz əmlak", electronics:"Elektronika", home:"Ev və bağ", fashion:"Geyim", kids:"Uşaq", services:"Xidmətlər", jobs:"İş", other:"Digər" },
  ka: { vehicles:"ტრანსპორტი", realestate:"უძრავი ქონება", electronics:"ელექტრონიკა", home:"სახლი და ბაღი", fashion:"ტანსაცმელი", kids:"ბავშვები", services:"სერვისები", jobs:"სამუშაო", other:"სხვა" },
  ru: { vehicles:"Транспорт", realestate:"Недвижимость", electronics:"Электроника", home:"Дом и сад", fashion:"Одежда", kids:"Детям", services:"Услуги", jobs:"Работа", other:"Другое" },
};
const ui: Record<Locale, Dict> = { az, ka, ru };
export function getT(locale: Locale) {
  const t = (k: string) => ui[locale][k] ?? k;
  return Object.assign(t, { region: (k: string) => regions[locale][k] ?? k, category: (k: string) => cats[locale][k] ?? k });
}
export type T = ReturnType<typeof getT>;
export const dateFmt = (d: Date, l: Locale) => new Intl.DateTimeFormat(l === "ka" ? "ka-GE" : l === "ru" ? "ru-RU" : "az-AZ", { dateStyle: "medium" }).format(d);
