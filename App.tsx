import React from 'react'
import { Text, View,StyleSheet } from 'react-native';
import Button from './components/custom/Button'

const App = () => {
  return (
   <View style={styles.container}>
    <Button title="Primary" size="sm" shade="loding" />
    <Button title="sec" shade="sec" size="md"/>
   </View>
  )
}

export default App;
const styles=StyleSheet.create({
  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#dddd",

  }
});