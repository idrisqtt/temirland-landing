// Addresses confirmed by the owner; each directory URL belongs to its own location.
export const locations = [
  {
    id: 'office', label: 'Офис',
    street: 'Первомайская нефтебаза, 161/1, здание «ДосТау», кабинет 17',
    locality: 'Алматы',
    maps: [{ label: 'Офис в 2ГИС', url: 'https://2gis.kz/almaty/firm/70000001113555410' }]
  },
  {
    id: 'warehouse', label: 'Склад в Туймебаева',
    street: 'Промзона, территория 48Д', locality: 'с. Мухаметжан Туймебаев',
    maps: [
      { label: 'Склад в 2ГИС', url: 'https://2gis.kz/almaty/firm/70000001113555251' },
      { label: 'Склад в Яндекс Картах', url: 'https://yandex.kz/maps/org/true_business/133268116722/' }
    ]
  },
  {
    id: 'warehouse-berezhinskogo', label: 'Склад на Бережинского',
    street: 'улица А. Ф. Бережинского, 1', locality: 'с. Аскара Токпанова',
    maps: [{ label: 'Склад на Бережинского в Яндекс Картах', url: 'https://yandex.kz/maps/org/true_business/118712250399/' }]
  }
];

export function enrichBusinessSchema(schema, domain) {
  const graph = schema['@graph'];
  const organization = graph.find(node => node['@id'] === `${domain}/#organization`);
  organization.alternateName = 'True Business';
  organization.sameAs = ['https://2gis.kz/almaty/branches/70000001113555250'];
  organization.location = locations.map(location => ({ '@id': `${domain}/#${location.id}` }));
  for (const location of locations) {
    let node = graph.find(node => node['@id'] === `${domain}/#${location.id}`);
    if (!node) {
      node = {
        '@type': 'LocalBusiness', '@id': `${domain}/#${location.id}`,
        parentOrganization: { '@id': `${domain}/#organization` },
        url: `${domain}/kontakty#${location.id}`,
        address: { '@type': 'PostalAddress', streetAddress: location.street, addressLocality: location.locality, addressRegion: 'Алматинская область', addressCountry: 'KZ' }
      };
      graph.push(node);
    }
    node.name = `truebusiness — ${location.label.toLowerCase()}`;
    node.sameAs = location.maps.map(map => map.url);
    node.hasMap = location.maps.map(map => map.url);
  }
  return schema;
}

const mapLinks = (location, esc) => location.maps.map(map => `<a class="text-link" href="${esc(map.url)}" target="_blank" rel="noopener">${esc(map.label)}</a>`).join('');

export function renderHomeLocations(esc) {
  return `<div class="contact-addresses reveal">${locations.map(location => `<div><h3>${esc(location.label)}</h3><p>${esc(location.street)}<br>${esc(location.locality)}</p><div class="location-map-links">${mapLinks(location, esc)}</div></div>`).join('')}<p class="location-visit-note">Перед поездкой согласуйте площадку и время отгрузки с менеджером.</p><a class="text-link" href="mailto:true_business@mail.ru">true_business@mail.ru</a></div>`;
}

export function renderLocationsSection(page, esc) {
  if (!['kontakty', 'o-kompanii'].includes(page.slug)) return '';
  return `<section class="page-section locations-section" aria-labelledby="locations-title"><h2 id="locations-title">Офис и склады на карте</h2><p>Для самовывоза согласуйте с менеджером, на какой площадке подготовлен ваш заказ. Перед поездкой уточните время работы и въезд.</p><div class="locations-grid">${locations.map(location => `<article id="${location.id}"><h3>${esc(location.label)}</h3><p>${esc(location.street)}<br>${esc(location.locality)}</p><div class="location-map-links">${mapLinks(location, esc)}</div></article>`).join('')}</div></section>`;
}
