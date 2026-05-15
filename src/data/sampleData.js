export const INITIAL_RECIPES = [
  {
    id: 'barbecue-001',
    name: 'Barbecue',
    category: 'Hambúrgueres',
    description: 'Hambúrguer Angus com molho barbecue, bacon fatiado, anel de cebola empanado e cheddar.',
    thumbnail: null,
    fichaImage: null,
    ingredients: [
      { id: 1, name: 'Pão Brioche',        qty: 2,   unit: 'un',  unitCost: 3.50,  note: 'selado na manteiga' },
      { id: 2, name: 'Hambúrguer Angus',   qty: 160, unit: 'g',   unitCost: 0.08,  note: '160g por unidade' },
      { id: 3, name: 'Cheddar Fatiado',    qty: 15,  unit: 'g',   unitCost: 0.12,  note: '' },
      { id: 4, name: 'Bacon Fatiado',      qty: 30,  unit: 'g',   unitCost: 0.15,  note: '60g em natura' },
      { id: 5, name: 'Anel de Cebola',     qty: 60,  unit: 'g',   unitCost: 0.05,  note: '3 unidades' },
      { id: 6, name: 'Molho Barbecue',     qty: 20,  unit: 'g',   unitCost: 0.06,  note: '' },
      { id: 7, name: 'Maionese Verde',     qty: 20,  unit: 'g',   unitCost: 0.07,  note: 'acompanha' },
    ],
    preparation: `1. Grelhe o hambúrguer Angus em chapa quente por 3 min de cada lado até atingir ponto desejado.
2. Adicione o cheddar fatiado sobre o hambúrguer e aguarde derreter.
3. Frite os anéis de cebola empanados em óleo a 180°C por 3 minutos até dourar.
4. Grelhe o bacon fatiado até crocante.
5. Aqueça o molho barbecue levemente.
6. Sele os pães brioche na manteiga em chapa quente até dourar.
7. Montagem (de baixo para cima): pão brioche base → hambúrguer com cheddar → bacon → anéis de cebola → molho barbecue → pão brioche topo.
8. Sirva acompanhado de maionese verde (20g) na parte externa.`,
    servings: 1,
    salePrice: 52.00,
  },
]
