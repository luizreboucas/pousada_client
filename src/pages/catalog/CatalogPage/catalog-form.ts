import type { components } from '../../../api/contracts/generated';

type Schema = components['schemas'];
export type Kind = 'categories' | 'resources' | 'services';
export type CatalogRow = Schema['ResourceTypeResponse'] | Schema['ResourceResponse'] | Schema['ServiceResponse'];

export const tabs = [
  { kind: 'categories', label: 'Categorias', singular: 'categoria' },
  { kind: 'resources', label: 'Recursos', singular: 'recurso' },
  { kind: 'services', label: 'Serviços', singular: 'serviço' },
] as const;

export const statuses = { available: 'Disponível', future: 'Futuro', unavailable: 'Indisponível', archived: 'Arquivado' };

type Choices = Record<string, string>;
export type Field = {
  name: string;
  label: string;
  choices?: Choices;
  type?: 'text' | 'number' | 'textarea' | 'checkbox';
  max?: number;
  required?: boolean;
  pattern?: string;
  initial?: string;
};

const pricing: Field = { name: 'pricing_mode', label: 'Preço', choices: { quote: 'Sob consulta', fixed: 'Fixo' }, required: true };
const fields: Record<Kind, Field[]> = {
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

export function editorFields(kind: Kind, row: CatalogRow | null, categories: CatalogRow[], resources: CatalogRow[]) {
  const existing = { ...row } as Record<string, unknown>;
  const linked = (name: string, label: string, rows: CatalogRow[]): Field => {
    const id = existing[name];
    const choices = Object.fromEntries(rows.filter((item) => item.status !== 'archived' || item.id === id).map((item) => [item.id, item.name]));
    if (typeof id === 'string' && !choices[id]) choices[id] = 'Vínculo atual';
    return { name, label, choices: { '': 'Sem vínculo', ...choices } };
  };
  const editableStatuses = { available: statuses.available, future: statuses.future, unavailable: statuses.unavailable };
  const list: Field[] = [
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
  return list.map((field) => ({
    ...field,
    value: String(existing[field.name] ?? field.initial ?? ''),
    checked: existing[field.name] === true,
    options: Object.entries(field.choices ?? {}),
  }));
}

export function catalogInput(kind: Kind, data: FormData, row: CatalogRow | null) {
  const value = (key: string) => String(data.get(key) ?? '').trim();
  const common = { name: value('name'), description: value('description'), status: value('status') as Schema['OfferStatus'] };
  const amenities = row && 'amenities' in row ? row.amenities : [];
  const pricing_mode = value('pricing_mode') as Schema['PricingMode'];

  switch (kind) {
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
