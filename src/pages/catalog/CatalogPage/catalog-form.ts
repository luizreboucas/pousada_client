import type { components } from '../../../api/contracts/generated';

type Schema = components['schemas'];
export type CoreKind = 'categories' | 'resources' | 'services';
export type Kind = CoreKind | 'media' | 'rates' | 'policies';
export type CoreRow = Schema['ResourceTypeResponse'] | Schema['ResourceResponse'] | Schema['ServiceResponse'];
export type CatalogRow = CoreRow | Schema['CommercialMediaResponse'] | Schema['RateRuleResponse'] | Schema['CatalogPolicyResponse'];

export const tabs = [
  { kind: 'categories', label: 'Categorias', singular: 'categoria' },
  { kind: 'resources', label: 'Recursos', singular: 'recurso' },
  { kind: 'services', label: 'Serviços', singular: 'serviço' },
  { kind: 'media', label: 'Fotos', singular: 'foto' },
  { kind: 'rates', label: 'Tarifas', singular: 'tarifa' },
  { kind: 'policies', label: 'Políticas', singular: 'política' },
] as const;

export const statuses = { available: 'Disponível', future: 'Futuro', unavailable: 'Indisponível', archived: 'Arquivado', draft: 'Rascunho', published: 'Publicado' };

type Choices = Record<string, string>;
export type Field = {
  name: string;
  label: string;
  choices?: Choices;
  type?: 'text' | 'number' | 'textarea' | 'checkbox' | 'date' | 'datetime-local' | 'file';
  max?: number;
  min?: number;
  required?: boolean;
  pattern?: string;
  initial?: string;
  hint?: string;
};

const pricing: Field = { name: 'pricing_mode', label: 'Preço', choices: { quote: 'Sob consulta', fixed: 'Fixo' }, required: true };
export const units = { night: 'Diária', hour: 'Hora', person: 'Pessoa', booking: 'Reserva' };
const targetKeys = ['resource_type_id', 'resource_id', 'service_id'] as const;
type Target = (typeof targetKeys)[number];

const fields: Record<CoreKind, Field[]> = {
  categories: [
    { name: 'kind', label: 'Tipo', required: true, choices: { room: 'Quarto', chalet: 'Chalé', space: 'Espaço' } },
    pricing,
  ],
  resources: [
    { name: 'code', label: 'Código', max: 80, required: true, pattern: '[A-Za-z0-9_.\\-]+' },
    { name: 'occupancy_basis', label: 'Período', required: true, choices: { stay_date: 'Diária', time_slot: 'Horário' } },
    { name: 'allocation_mode', label: 'Alocação', required: true, choices: { exclusive: 'Exclusiva', shared: 'Compartilhada' } },
    { name: 'capacity', label: 'Capacidade de alocação', type: 'number', max: 2147483647, required: true, initial: '1' },
    { name: 'guest_capacity', label: 'Capacidade de hóspedes', type: 'number', max: 2147483647 },
  ],
  services: [
    { name: 'kind', label: 'Tipo', required: true, choices: { day_use: 'Day use', meal: 'Refeição', coffee: 'Café', event: 'Evento', other: 'Outro' } },
    pricing,
    { name: 'requires_human', label: 'Requer atendimento humano', type: 'checkbox' },
    { name: 'requires_schedule', label: 'Requer agendamento', type: 'checkbox' },
    { name: 'requires_advance_payment', label: 'Requer pagamento antecipado', type: 'checkbox' },
  ],
};

export function targetValue(row: CatalogRow | null) {
  if (row && 'resource_type_id' in row && row.resource_type_id) return `resource_type_id:${row.resource_type_id}`;
  if (row && 'resource_id' in row && row.resource_id) return `resource_id:${row.resource_id}`;
  if (row && 'service_id' in row && row.service_id) return `service_id:${row.service_id}`;
  return '';
}

export function editorFields(kind: Kind, row: CatalogRow | null, categories: CoreRow[], resources: CoreRow[], services: CoreRow[] = []) {
  const existing = { ...row } as Record<string, unknown>;
  const linked = (name: string, label: string, rows: CoreRow[]): Field => {
    const id = existing[name];
    const choices = Object.fromEntries(rows.filter((item) => item.status !== 'archived' || item.id === id).map((item) => [item.id, item.name]));
    if (typeof id === 'string' && !choices[id]) choices[id] = 'Vínculo atual';
    return { name, label, choices: { '': 'Sem vínculo', ...choices } };
  };
  const editableStatuses = { available: statuses.available, future: statuses.future, unavailable: statuses.unavailable };
  const commercial = kind === 'media' || kind === 'rates' || kind === 'policies';
  const list: Field[] = commercial ? commercialFields(kind, row, { resource_type_id: categories, resource_id: resources, service_id: services }) : [
    { name: 'name', label: 'Nome', max: 120, required: true },
    ...fields[kind],
    { name: 'status', label: 'Situação', choices: editableStatuses, initial: 'future', required: true },
    { name: 'description', label: 'Descrição', type: 'textarea', max: 10000 },
  ];
  if (kind === 'resources') {
    list.push(linked('resource_type_id', 'Categoria', categories));
    if (row) list.push({ name: 'inventory_change_reason', label: 'Motivo da mudança de inventário', max: 1000 });
  }
  if (kind === 'services') list.push(linked('inventory_resource_id', 'Recurso vinculado', resources));
  return list.map((field) => {
    const saved = existing[field.name];
    return {
      ...field,
      value: field.type === 'datetime-local' && typeof saved === 'string'
        ? new Date(saved).toISOString().slice(0, -1)
        : String(saved ?? field.initial ?? ''),
      checked: saved === true,
      options: Object.entries(field.choices ?? {}),
    };
  });
}

function commercialFields(kind: 'media' | 'rates' | 'policies', row: CatalogRow | null, groups: Record<Target, CoreRow[]>) {
  const current = targetValue(row);
  const choices: Choices = {};
  const labels = { resource_type_id: 'Categoria', resource_id: 'Recurso', service_id: 'Serviço' };
  if (kind !== 'rates') choices[''] = 'Pousada inteira';
  for (const key of targetKeys) {
    if (kind === 'rates' && key === 'resource_id') continue;
    for (const item of groups[key]) {
      const value = `${key}:${item.id}`;
      if (item.status !== 'archived' || value === current) choices[value] = `${labels[key]} · ${item.name}`;
    }
  }
  if (current && !choices[current]) choices[current] = 'Vínculo atual';
  const publication = { draft: statuses.draft, published: statuses.published };
  const dateType = kind === 'rates' ? 'date' : 'datetime-local';
  const fields: Field[] = [
    { name: 'target', label: 'Aplica-se a', choices, required: kind === 'rates', initial: current },
    { name: 'status', label: 'Situação', choices: publication, required: true, initial: 'draft' },
    { name: 'valid_from', label: kind === 'rates' ? 'Válida a partir de' : 'Vigência inicial (UTC)', type: dateType },
    { name: 'valid_until', label: kind === 'rates' ? 'Válida até (data exclusiva)' : 'Vigência final (UTC, exclusiva)', type: dateType },
  ];
  if (kind === 'media') fields.unshift(
    { name: 'file', label: row ? 'Substituir foto' : 'Arquivo da foto', type: 'file', required: !row, hint: 'JPG, PNG ou WebP.' },
    { name: 'caption', label: 'Legenda', max: 500 },
    { name: 'is_illustrative', label: 'Foto ilustrativa', type: 'checkbox' },
  );
  if (kind === 'rates') fields.unshift(
    { name: 'amount_minor', label: 'Valor em unidades mínimas', type: 'number', min: 0, max: Number.MAX_SAFE_INTEGER, required: true, hint: 'Para BRL, 15000 representa R$ 150,00.' },
    { name: 'currency', label: 'Moeda', initial: 'BRL', pattern: '[A-Z]{3}', max: 3, required: true },
    { name: 'price_unit', label: 'Unidade', choices: units, required: true },
  );
  if (kind === 'policies') fields.unshift(
    { name: 'code', label: 'Código', max: 80, required: true, pattern: '[A-Za-z0-9_.\\-]+' },
    { name: 'content', label: 'Texto da política', type: 'textarea', max: 20000, required: true },
  );
  return fields;
}

export function formatRate(amountMinor: number, currency: string) {
  if (!Number.isSafeInteger(amountMinor)) return `${currency} · valor fora da precisão disponível`;
  const formatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency });
  const decimals = formatter.resolvedOptions().maximumFractionDigits ?? 0;
  const divisor = 10n ** BigInt(decimals);
  const minor = BigInt(amountMinor);
  const fraction = String(minor % divisor).padStart(decimals, '0');
  return formatter.formatToParts(minor / divisor)
    .map((part) => part.type === 'fraction' ? fraction : part.value).join('');
}

function validity(value: string, previous: string | null, dateOnly: boolean) {
  if (!value || dateOnly) return value || null;
  const iso = new Date(`${value}Z`).toISOString();
  return previous && Date.parse(previous) === Date.parse(iso) ? previous : iso;
}

export function catalogInput(kind: Kind, data: FormData, row: CatalogRow | null) {
  const value = (key: string) => String(data.get(key) ?? '').trim();
  const common = { name: value('name'), description: value('description'), status: value('status') as Schema['OfferStatus'] };
  const amenities = row && 'amenities' in row ? row.amenities : [];
  const pricing_mode = value('pricing_mode') as Schema['PricingMode'];

  const publication = () => ({
    status: value('status') as Schema['PublicationStatus-Input'],
    valid_from: validity(value('valid_from'), row && 'valid_from' in row ? row.valid_from : null, kind === 'rates'),
    valid_until: validity(value('valid_until'), row && 'valid_until' in row ? row.valid_until : null, kind === 'rates'),
  });
  const [target, id] = value('target').split(':');
  const targetId = (key: Target) => target === key ? id : null;

  switch (kind) {
    case 'media':
      return { kind, body: {
        ...publication(), resource_type_id: targetId('resource_type_id'), resource_id: targetId('resource_id'),
        service_id: targetId('service_id'), caption: value('caption'), is_illustrative: data.has('is_illustrative'),
      } satisfies Omit<Schema['CreateCommercialMediaInput'], 'file_id'> };
    case 'rates':
      return { kind, body: {
        ...publication(), resource_type_id: targetId('resource_type_id'), service_id: targetId('service_id'),
        price_unit: value('price_unit') as Schema['PriceUnit'], amount_minor: Number(value('amount_minor')), currency: value('currency'),
      } satisfies Schema['CreateRateInput'] };
    case 'policies':
      return { kind, body: {
        ...publication(), resource_type_id: targetId('resource_type_id'), resource_id: targetId('resource_id'),
        service_id: targetId('service_id'), code: value('code'), content: value('content'),
      } satisfies Schema['CreatePolicyInput'] };
    case 'categories':
      return { kind, body: { ...common, amenities, pricing_mode, kind: value('kind') as Schema['ResourceKind'] } satisfies Schema['CreateResourceTypeInput'] };
    case 'resources':
      return { kind, body: {
        ...common,
        amenities,
        code: value('code'),
        resource_type_id: value('resource_type_id') || null,
        occupancy_basis: value('occupancy_basis') as Schema['OccupancyBasis'],
        allocation_mode: value('allocation_mode') as Schema['AllocationMode'],
        capacity: Number(value('capacity')),
        guest_capacity: value('guest_capacity') ? Number(value('guest_capacity')) : null,
      } satisfies Schema['CreateResourceInput'], reason: value('inventory_change_reason') || null };
    case 'services':
      return { kind, body: {
        ...common,
        kind: value('kind') as Schema['ServiceKind'],
        pricing_mode,
        inventory_resource_id: value('inventory_resource_id') || null,
        requires_human: data.has('requires_human'),
        requires_schedule: data.has('requires_schedule'),
        requires_advance_payment: data.has('requires_advance_payment'),
      } satisfies Schema['CreateServiceInput'] };
  }
}
