import { createHash } from 'node:crypto';

export const priceRowId = item => `pipe-${createHash('sha256').update(item.name).digest('hex').slice(0, 12)}`;

// Explicit examples, not claims about popularity or current stock.
export const priceExamples = [
  { slug: 'truby-elektrosvarnye-almaty', label: 'Электросварные', name: 'Труба 108×4 · новая электросварная' },
  { slug: 'truby-besshovnye-almaty', label: 'Бесшовные', name: 'Труба 89 ×6, б/ш' },
  { slug: 'truby-ocinkovannye-almaty', label: 'Оцинкованные', name: 'Труба оцинк. 60(50)×3' },
  { slug: 'truby-bolshogo-diametra', label: 'Большого диаметра', name: 'Труба 530×8 · новая электросварная' }
];

export function renderHomePrices(items, categories, esc, money) {
  const rows = priceExamples.map(example => {
    const item = items.find(item => item.category === 'pipes' && item.name === example.name && categories[example.slug].select(item));
    if (!item || !Number.isFinite(item.prices.m) || !Number.isFinite(item.prices.t)) {
      throw new Error(`Missing price example: ${example.name}`);
    }
    return `<tr><th scope="row"><a href="/${example.slug}#${priceRowId(item)}">${esc(example.label)}</a><small>${esc(item.name)}</small></th><td>${money(item.prices.m)} <span class="price-unit">₸/м</span></td><td>${money(item.prices.t)} <span class="price-unit">₸/т</span></td></tr>`;
  }).join('');
  return `<!-- catalog-prices:start -->
    <section class="catalog-prices section" id="pipe-prices" aria-labelledby="pipe-prices-title">
      <div class="section-heading"><h2 id="pipe-prices-title">Цены на стальные трубы</h2><p>Примеры из прайса за октябрь 2026 года. Откройте категорию, чтобы посмотреть остальные размеры и длины.</p></div>
      <div class="catalog-price-scroll" tabindex="0" role="region" aria-label="Примеры цен на трубы"><table class="catalog-price-table"><thead><tr><th scope="col">Труба и размер из прайса</th><th scope="col">Цена за метр</th><th scope="col">Цена за тонну</th></tr></thead><tbody>${rows}</tbody></table></div>
      <p class="catalog-price-note">Цены включают НДС. Наличие и итоговую стоимость подтверждает менеджер; резка и доставка рассчитываются отдельно.</p>
      <a class="text-link" href="/kak-zakazat-truby">Как заказать: расчёт, оплата и получение</a>
    </section>
    <!-- catalog-prices:end -->`;
}
