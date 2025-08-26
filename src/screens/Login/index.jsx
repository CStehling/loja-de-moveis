import React, { useState } from 'react'
import { Flex, Text, Button } from '@chakra-ui/react'
import { Form, Icon } from 'components'
import { data, initial, validation } from './settings'

export const Login = () => {
  const [values, getValues] = useState({ params: initial, isValid: false })
  return (
    <Flex w="100vw" h="100vh" align="center" justify="center" p="60px">
      <Flex w="100%">
        <Icon name="" />
      </Flex>
      <Flex
        w="55%"
        h="65%"
        bg="card"
        borderRadius="16px"
        flexDir="column"
        align="center"
        justify="space-between"
        p="32px"
      >
        <Text
          ml="5px"
          color="secondary"
          fontSize="24px"
          fontFamily="bold"
          mb="12px"
        >
          Acesse a sua conta
        </Text>
        <Form
          w="100%"
          validationSchema={validation}
          data={data}
          initialValues={values?.params}
          getValues={getValues}
        />
        <Button w="100%" h="50px" bg="secondary" _hover={false}>
          <Text color="white">Login</Text>
        </Button>
      </Flex>
    </Flex>
  )
}
