import regions from './regions.json';

export type RussianRegion = {
  id: string;
  lon: number;
  lat: number;
  name: string;
  area: string;
};

export type RussianLandmark = {
  name: string;
  kind: 'architecture' | 'bridge' | 'waterfront' | 'nature' | 'memorial';
  description: string;
};

export const russianRegions = regions as RussianRegion[];

export const russianLandmarks: Record<string, RussianLandmark[]> = {
  moscow: [
    { name: 'Московский Кремль', kind: 'architecture', description: 'Крепостной ансамбль на Боровицком холме' },
    { name: 'Храм Василия Блаженного', kind: 'architecture', description: 'Собор на Красной площади' },
    { name: 'Большой Москворецкий мост', kind: 'bridge', description: 'Мост через Москву-реку' },
  ],
  'saint-petersburg': [
    { name: 'Зимний дворец', kind: 'architecture', description: 'Главный корпус музейного комплекса Эрмитаж' },
    { name: 'Адмиралтейство', kind: 'architecture', description: 'Историческое здание у Адмиралтейской набережной' },
    { name: 'Исаакиевский собор', kind: 'architecture', description: 'Собор на Исаакиевской площади' },
  ],
  kazan: [
    { name: 'Казанский кремль', kind: 'architecture', description: 'Историческая крепость на берегу Казанки' },
    { name: 'Мечеть Кул-Шариф', kind: 'architecture', description: 'Мечеть в Казанском кремле' },
    { name: 'Башня Сююмбике', kind: 'architecture', description: 'Историческая башня Казанского кремля' },
  ],
  sochi: [
    { name: 'Морской вокзал', kind: 'architecture', description: 'Здание морского порта Сочи' },
    { name: 'Зимний театр', kind: 'architecture', description: 'Театр в историческом центре' },
    { name: 'Черноморская набережная', kind: 'waterfront', description: 'Побережье Чёрного моря' },
  ],
  'nizhny-novgorod': [
    { name: 'Нижегородский кремль', kind: 'architecture', description: 'Крепость на Дятловых горах' },
    { name: 'Чкаловская лестница', kind: 'architecture', description: 'Монументальная лестница у Волги' },
    { name: 'Стрелка Оки и Волги', kind: 'waterfront', description: 'Место слияния двух рек' },
  ],
  vladivostok: [
    { name: 'Золотой мост', kind: 'bridge', description: 'Вантовый мост через бухту Золотой Рог' },
    { name: 'Русский мост', kind: 'bridge', description: 'Мост на остров Русский' },
    { name: 'Орлиное гнездо', kind: 'nature', description: 'Смотровая площадка на сопке' },
  ],
  yekaterinburg: [
    { name: 'Плотинка', kind: 'waterfront', description: 'Историческая плотина на реке Исеть' },
    { name: 'Дом Севастьянова', kind: 'architecture', description: 'Исторический особняк на берегу городского пруда' },
    { name: 'Храм на Крови', kind: 'architecture', description: 'Храм в центре Екатеринбурга' },
  ],
  'baikal-olkhon': [
    { name: 'Мыс Бурхан', kind: 'nature', description: 'Скала Шаманка на острове Ольхон' },
    { name: 'Байкальский берег', kind: 'nature', description: 'Береговая линия озера Байкал' },
  ],
  kamchatka: [
    { name: 'Авачинская бухта', kind: 'waterfront', description: 'Тихоокеанская бухта у Петропавловска-Камчатского' },
    { name: 'Авачинский вулкан', kind: 'nature', description: 'Действующий вулкан Камчатки' },
    { name: 'Корякский вулкан', kind: 'nature', description: 'Вулканический массив к северу от города' },
  ],
  novosibirsk: [
    { name: 'Новосибирский театр оперы и балета', kind: 'architecture', description: 'Главный театр города на площади Ленина' },
    { name: 'Бугринский мост', kind: 'bridge', description: 'Арочный мост через Обь' },
  ],
  kaliningrad: [
    { name: 'Кафедральный собор', kind: 'architecture', description: 'Собор на острове Канта' },
    { name: 'Рыбная деревня', kind: 'architecture', description: 'Квартал на берегу Преголи' },
  ],
  murmansk: [
    { name: 'Мемориал Защитникам Советского Заполярья', kind: 'memorial', description: 'Мемориальный комплекс на Зелёном мысе' },
    { name: 'Кольский залив', kind: 'waterfront', description: 'Залив Баренцева моря' },
  ],
  samara: [
    { name: 'Самарская набережная', kind: 'waterfront', description: 'Набережная Волги' },
    { name: 'Площадь Славы', kind: 'memorial', description: 'Площадь с монументом Славы' },
  ],
  volgograd: [
    { name: 'Мамаев курган', kind: 'memorial', description: 'Мемориальный комплекс на главной высоте города' },
    { name: 'Родина-мать зовёт!', kind: 'memorial', description: 'Монумент на Мамаевом кургане' },
  ],
  'rostov-on-don': [
    { name: 'Набережная Дона', kind: 'waterfront', description: 'Городская набережная реки Дон' },
    { name: 'Ворошиловский мост', kind: 'bridge', description: 'Мост через Дон' },
  ],
};

export function getRussianRegion(id: string) {
  return russianRegions.find((region) => region.id === id);
}

export function getRussianLandmarks(id: string) {
  return russianLandmarks[id] ?? [];
}
