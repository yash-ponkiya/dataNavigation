import { Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { styles } from '../component/styles'
import { SafeAreaView } from 'react-native-safe-area-context'

const SecondScreen = ({route,navigation}:any) => {
  const {name,email,phone,place} = route.params

  return (
    <SafeAreaView>
      <Text style={styles.title}>SecondScreen</Text>
      <Text style={styles.outputStyle}>Name:{name} </Text>
      <Text style={styles.outputStyle}>Email:{email} </Text>
      <Text style={styles.outputStyle}>Phone:{phone} </Text>
      <Text style={styles.outputStyle}>Place:{place} </Text>
      <TouchableOpacity
      style={styles.buttonStyle}
        onPress={() => navigation.goBack() }
      >
        <Text style={styles.buttonText}>Go back</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default SecondScreen
