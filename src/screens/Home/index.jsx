import React from 'react'
import { Flex, Text, Grid, GridItem } from '@chakra-ui/layout'
import { Header, PromotionCard, ProductCard } from 'components'
import { Carousel } from 'react-responsive-carousel'
import { useQuery } from 'react-query'
import { useProduct, useBreakpoint } from 'services/hooks'
import 'react-responsive-carousel/lib/styles/carousel.min.css'

export const Home = () => {
  const { getProducts } = useProduct()
  const { isDesktop } = useBreakpoint()

  const { data, isLoading } = useQuery('get-products', getProducts)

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
      <Flex w="100%" paddingX="5%" mt="5%" flexDir="column">
        <Text
          fontSize="24px"
          mb="2%"
          mt="-20px"
          color="secondary"
          fontWeight="bold"
        >
          Promoções imperdíveis
        </Text>
        <Carousel
          autoPlay
          showArrows
          showStatus={false}
          infiniteLoop
          showIndicators={isDesktop ? true : false}
        >
          {isLoading
            ? [0]?.map((i) => <PromotionCard key={i} loading={isLoading} />)
            : data
                ?.filter((i) => i?.isPromotion)
                ?.map((item) => <PromotionCard key={item.id} {...item} />)}
        </Carousel>
        <Text
          fontSize="24px"
          mb="2%"
          mt="-20px"
          color="secondary"
          fontWeight="bold"
        >
          Confira nossos produtos:
        </Text>
        <Grid
          justifyItems="flex-start"
          templateRows={{ base: 'auto', lg: 'repeat(2, 1fr)' }}
          templateColumns={{ md: 'repeat(3, 1fr)', lg: 'repeat(4, 1fr)' }}
          gap="16px"
        >
          {(isLoading ? [0, 1, 2, 3] : data)?.map((i) => (
            <GridItem key={i.id} w="100%">
              <ProductCard {...i} loading={isLoading} />
            </GridItem>
          ))}
        </Grid>
      </Flex>
    </Flex>
  )
}
