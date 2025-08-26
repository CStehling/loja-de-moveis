import React from 'react'
import { Text, Flex } from '@chakra-ui/react'
import { category } from 'utils/categorys'
import { formatPrice } from 'utils/format-price'

export const desktopColumns = [
  { key: 'name', label: 'Produto', render: (item) => item.name },
  {
    key: 'price',
    label: 'Preço',
    render: (item) => formatPrice(item.price),
  },
  {
    key: 'isPromotion',
    label: 'Promocional',
    render: (item) => (item?.isPromotion ? 'Sim' : 'Não'),
  },
  {
    key: 'category',
    label: 'Categoria',
    render: (item) => category?.find((i) => i.id === item?.categoryId)?.value,
  },
]

export const mobileColumns = [
  {
    key: 'name',
    render: (item) => (
      <Flex align="flex-start" flexDir="column">
        <Text>Nome: {item?.name}</Text>
        <Text>Preço: {formatPrice(item.price)}</Text>
        <Text>Promocional: {item?.isPromotion ? 'Sim' : 'Não'}</Text>
        <Text>
          Categoria: {category?.find((i) => i.id === item?.categoryId)?.value}
        </Text>
      </Flex>
    ),
  },
]
