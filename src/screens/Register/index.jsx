import React, { useEffect } from 'react'
import { Flex, Text } from '@chakra-ui/layout'
import { Header, Table } from 'components'
import { useBreakpoint } from 'services/hooks'
import { useModalStore, useUserStore, useProductStore } from 'services/stores'
import { useQuery } from 'react-query'
import { useProduct } from 'services/hooks'
import 'react-responsive-carousel/lib/styles/carousel.min.css'
import { Button } from '@chakra-ui/react'
import { desktopColumns, mobileColumns } from './settings'
import { useRouter } from 'next/router'

export const Register = () => {
  const router = useRouter()
  const { getProducts } = useProduct()
  const { isDesktop } = useBreakpoint()
  const { name } = useUserStore()
  const { setCurrentModal } = useModalStore()
  const { setProduct } = useProductStore()

  const { data, isLoading } = useQuery('get-products', getProducts)

  useEffect(() => {
    if (!name) {
      router.push('/')
    }
  }, [])
  return (
    <Flex
      w="100%"
      h="auto"
      align="flex-start"
      justify="flex-start"
      flexDir="column"
      pb="100px"
    >
      <Header />
      <Flex
        w="100%"
        paddingX="5%"
        mt="5%"
        flexDir="row"
        justify="space-between"
        align="center"
      >
        <Text
          fontSize="24px"
          color="secondary"
          fontWeight="bold"
          w={{ md: '25%', lg: '10%' }}
        >
          Produtos
        </Text>
        <Button
          w={{ md: '25%', lg: '20%' }}
          _hover={false}
          bg="secondary"
          color="white"
          onClick={() => {
            setCurrentModal('productModal')
          }}
          fontSize={{ md: '16px' }}
        >
          + Adicionar produto
        </Button>
      </Flex>
      <Flex w="100%" paddingX="5%" mt="24px">
        <Table
          isSelectableRow
          data={data || []}
          loading={isLoading}
          columns={isDesktop ? desktopColumns : mobileColumns}
          onSelect={(i) => {
            setProduct(i)
            setCurrentModal('productModal')
          }}
        />
      </Flex>
    </Flex>
  )
}
