import { mesa_estudos } from 'assets/img/application'
import { armario_cozinha } from 'assets/img/application'
import { armario_banheiro } from 'assets/img/application'
import { cama } from 'assets/img/application'
import { guarda_roupa_1 } from 'assets/img/application'
import { mesa_centro } from 'assets/img/application'
import { sofa } from 'assets/img/application'
import { movel_sala } from 'assets/img/application'
import { mesa_jantar } from 'assets/img/application'
import { sofa_cama } from 'assets/img/application'
import { cama_2 } from 'assets/img/application'

export const render = [
  {
    id: 0,
    name: 'Mesa de estudos',
    price: 'R$ 120,00',
    description: 'Mesa de estudos Mobile',
    unitys: [
      {
        name: 'Unidade Curvelo',
        address: 'Rua Amarildo Campos, 176, Curvelo',
        phone: '5531999998888',
      },
      {
        name: 'Unidade Gunhães',
        address: 'Rua Travessia Fontoura, 1760, Gunhães',
        phone: '5531999998888',
      },
      {
        name: 'Unidade Felício Rocho',
        address: 'Rua Leonardo di Caprio, 1090, Gunhães',
        phone: '5531999998888',
      },
      {
        name: 'Unidade Caeté',
        address: 'Avenida João Pinheiro, 785, Gunhães',
        phone: '5531999998888',
      },
    ],
    image: [
      mesa_estudos,
      armario_banheiro,
      armario_cozinha,
      cama,
      guarda_roupa_1,
    ],
  },
  {
    id: 1,
    name: 'Armário para banheiro',
    price: 'R$ 99,00',
    description: 'Armário para banheiro várias cores',
    unitys: [
      {
        name: 'Unidade Curvelo',
        address: 'Rua Amarildo Campos, 176, Curvelo',
        phone: '5531999998888',
      },
      {
        name: 'Unidade Gunhães',
        address: 'Rua Travessia Fontoura, 1760, Gunhães',
        phone: '5531999998888',
      },
      {
        name: 'Unidade Felício Rocho',
        address: 'Rua Leonardo di Caprio, 1090, Gunhães',
        phone: '5531999998888',
      },
    ],
    image: [
      armario_banheiro,
      mesa_estudos,
      armario_cozinha,
      cama,
      guarda_roupa_1,
    ],
  },
  {
    id: 2,
    name: 'Armário para cozinha',
    price: 'R$ 229,90',
    description: 'Armário para cozinha planejado',
    unitys: [
      {
        name: 'Unidade Curvelo',
        address: 'Rua Amarildo Campos, 176, Curvelo',
        phone: '5531999998888',
      },
      {
        name: 'Unidade Gunhães',
        address: 'Rua Travessia Fontoura, 1760, Gunhães',
        phone: '5531999998888',
      },
    ],
    image: [
      armario_cozinha,
      mesa_estudos,
      armario_banheiro,
      cama,
      guarda_roupa_1,
    ],
  },
  {
    id: 3,
    name: 'Cama de casal',
    price: 'R$ 999,90',
    description: 'Tamanho king size',
    unitys: [
      {
        name: 'Unidade Curvelo',
        address: 'Rua Amarildo Campos, 176, Curvelo',
        phone: '5531999998888',
      },
    ],
    image: [
      cama,
      mesa_estudos,
      armario_banheiro,
      armario_cozinha,
      guarda_roupa_1,
    ],
  },
  {
    id: 4,
    name: 'Guarda roupa 4 portas',
    price: 'R$ 354,00',
    description: 'Guarda roupa com 6 portas e 12 gavetas',
    unitys: [
      {
        name: 'Unidade Curvelo',
        address: 'Rua Amarildo Campos, 176, Curvelo',
        phone: '5531999998888',
      },
      {
        name: 'Unidade Caeté',
        address: 'Avenida João Pinheiro, 785, Gunhães',
        phone: '5531999998888',
      },
    ],
    image: [
      guarda_roupa_1,
      mesa_estudos,
      armario_banheiro,
      armario_cozinha,
      cama,
    ],
  },
  {
    id: 5,
    name: 'Mesa centro de sala',
    price: 'R$ 150,00',
    description: 'Mesa centro de sala',
    unitys: [
      {
        name: 'Unidade Gunhães',
        address: 'Rua Travessia Fontoura, 1760, Gunhães',
        phone: '5531999998888',
      },
      {
        name: 'Unidade Felício Rocho',
        address: 'Rua Leonardo di Caprio, 1090, Gunhães',
        phone: '5531999998888',
      },
      {
        name: 'Unidade Caeté',
        address: 'Avenida João Pinheiro, 785, Gunhães',
        phone: '5531999998888',
      },
    ],
    image: [mesa_centro],
  },
  {
    id: 6,
    name: 'Sofá 3 lugares',
    price: 'R$ 120,00',
    description: 'Sofá impermeável de 3 lugares',
    unitys: [
      {
        name: 'Unidade Curvelo',
        address: 'Rua Amarildo Campos, 176, Curvelo',
        phone: '5531999998888',
      },
    ],
    image: [sofa],
  },
  {
    id: 7,
    name: 'Hack televisão',
    price: 'R$ 120,00',
    description: 'Móvel/hack para televisão',
    unitys: [
      {
        name: 'Unidade Felício Rocho',
        address: 'Rua Leonardo di Caprio, 1090, Gunhães',
        phone: '5531999998888',
      },
      {
        name: 'Unidade Caeté',
        address: 'Avenida João Pinheiro, 785, Gunhães',
        phone: '5531999998888',
      },
    ],
    image: [movel_sala],
  },
]

export const promotions = [
  {
    id: 0,
    label: 'Mesa de jantar 6 lugares com 50% de desconto',
    description: 'Mesa de jantar 6 lugares',
    price: 'R$ 459,99',
    image: [mesa_jantar],
    button: 'Comprar agora',
    unitys: [
      {
        name: 'Unidade Caeté',
        address: 'Avenida João Pinheiro, 785, Gunhães',
        phone: '5531999998888',
      },
    ],
  },
  {
    id: 1,
    label: 'Sofá cama Paris com desconto de 35%',
    description: 'Sofá cama 4 lugares',
    price: 'R$ 299,99',
    image: [sofa_cama],
    button: 'Comprar agora',
    unitys: [
      {
        name: 'Unidade Curvelo',
        address: 'Rua Amarildo Campos, 176, Curvelo',
        phone: '5531999998888',
      },
      {
        name: 'Unidade Gunhães',
        address: 'Rua Travessia Fontoura, 1760, Gunhães',
        phone: '5531999998888',
      },
      {
        name: 'Unidade Felício Rocho',
        address: 'Rua Leonardo di Caprio, 1090, Gunhães',
        phone: '5531999998888',
      },
      {
        name: 'Unidade Caeté',
        address: 'Avenida João Pinheiro, 785, Gunhães',
        phone: '5531999998888',
      },
    ],
  },
  {
    id: 2,
    label: 'Cama de solteiro com 35% de desconto',
    description: 'Cama de solteiro',
    price: 'R$ 59,99',
    image: [cama_2],
    button: 'Comprar agora',
    unitys: [
      {
        name: 'Unidade Curvelo',
        address: 'Rua Amarildo Campos, 176, Curvelo',
        phone: '5531999998888',
      },
      {
        name: 'Unidade Felício Rocho',
        address: 'Rua Leonardo di Caprio, 1090, Gunhães',
        phone: '5531999998888',
      },
      {
        name: 'Unidade Caeté',
        address: 'Avenida João Pinheiro, 785, Gunhães',
        phone: '5531999998888',
      },
    ],
  },
]
