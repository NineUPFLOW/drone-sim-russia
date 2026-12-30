import regions from './regions.json';

export type SkywardRegion = {
  id: string;
  name: string;
  sector: string;
  style: string;
};

export type SkywardLandmark = {
  name: string;
  kind: 'architecture' | 'bridge' | 'waterfront' | 'nature' | 'memorial';
  description: string;
};

export const skywardRegions = regions as SkywardRegion[];

export const skywardLandmarks: Record<string, SkywardLandmark[]> = {
  vyshnegorsk: [
    { name: 'Собор Восхождения', kind: 'architecture', description: 'Главный собор квартала Восхождения' },
    { name: 'Башня Первого Света', kind: 'architecture', description: 'Смотровая башня над старым центром' },
    { name: 'Мост Восхождения', kind: 'bridge', description: 'Каменный мост через городскую реку' },
  ],
  severodolsk: [
    { name: 'Адмиралтейская Игла', kind: 'architecture', description: 'Шпиль северной гавани' },
    { name: 'Канальный Мост', kind: 'bridge', description: 'Мост над каналом старого порта' },
    { name: 'Морской Форт', kind: 'architecture', description: 'Бастион на входе в гавань' },
  ],
  zlatogorye: [
    { name: 'Белая Крепость', kind: 'architecture', description: 'Крепостной ансамбль на холме' },
    { name: 'Минарет Золотого Света', kind: 'architecture', description: 'Высокий минарет белой крепости' },
    { name: 'Купеческий Двор', kind: 'architecture', description: 'Торговые ряды у крепостной стены' },
  ],
  teploberezhye: [
    { name: 'Морской Вокзал', kind: 'architecture', description: 'Вокзал южной гавани' },
    { name: 'Маяк Тёплого Берега', kind: 'architecture', description: 'Маяк на выходе из бухты' },
    { name: 'Канатная Станция', kind: 'architecture', description: 'Станция подъёма к смотровой площадке' },
  ],
  krutolozhye: [
    { name: 'Крутоложский Кремль', kind: 'architecture', description: 'Крепость на высоком берегу' },
    { name: 'Смотровая Башня', kind: 'architecture', description: 'Башня над речной излучиной' },
    { name: 'Стадион Волны', kind: 'architecture', description: 'Арена у воды' },
  ],
  vostochnomorsk: [
    { name: 'Утёсный Мост', kind: 'bridge', description: 'Вантовый мост через восточную бухту' },
    { name: 'Маяк Восточной Гавани', kind: 'architecture', description: 'Маяк на скальном мысе' },
    { name: 'Морская Батарея', kind: 'architecture', description: 'Старая береговая батарея' },
  ],
  rudnogorsk: [
    { name: 'Старая Плотина', kind: 'waterfront', description: 'Плотина у северного берега' },
    { name: 'Рудная Башня', kind: 'architecture', description: 'Башня над шахтным кварталом' },
    { name: 'Заводской Двор', kind: 'architecture', description: 'Промышленный двор у воды' },
  ],
  shirotogorsk: [
    { name: 'Оперный Дом', kind: 'architecture', description: 'Театр на главном проспекте' },
    { name: 'Радиобашня', kind: 'architecture', description: 'Высотная радиобашня' },
    { name: 'Широтный Мост', kind: 'bridge', description: 'Мост через широкую реку' },
  ],
  yantarnogorsk: [
    { name: 'Старый Собор', kind: 'architecture', description: 'Собор исторического квартала' },
    { name: 'Янтарная Башня', kind: 'architecture', description: 'Башня у старой ратуши' },
    { name: 'Городские Ворота', kind: 'architecture', description: 'Каменные ворота старого города' },
  ],
  'polyarnaya-gavan': [
    { name: 'Полярный Маяк', kind: 'architecture', description: 'Маяк северного порта' },
    { name: 'Северный Мост', kind: 'bridge', description: 'Мост через ледяную бухту' },
    { name: 'Станция Связи', kind: 'architecture', description: 'Радиостанция на скальном плато' },
  ],
};

export function getSkywardRegion(id: string) {
  return skywardRegions.find((region) => region.id === id);
}

export function getSkywardLandmarks(id: string) {
  return skywardLandmarks[id] ?? [];
}
