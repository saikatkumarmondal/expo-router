import React from 'react'
import { View,Text,StyleSheet } from 'react-native'
const ProfileScreen = ({route}) => {
    const {userInfo} = route.params;
  return (
    <View style={styles.container}>
        <Text style={styles.text}>Profile Screen</Text>
        <Text style={styles.text}>Profile Email:{userInfo.email} </Text>
        <Text style={styles.text}>Profile Name:{userInfo.name}</Text>
        <Text style={styles.text}>Profile Location:{userInfo.location}</Text>
        
    </View>
  )
}
const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems:'center',
        justifyContent:'center'
    },
    text:{
       fontFamily:20,
       fontWeight:'bold',
       color:'blue'
    }
})
export default ProfileScreen