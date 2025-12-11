import React from 'react'
import { View,Text,StyleSheet,TouchableOpacity } from 'react-native'
const HomeScreen = ({navigation}) => {
    const userInfo ={
        id: 1,
        name:"Saikat",
        email: "mondalsaikatkumar@gmail.com",
        location:"khulna"
    }
  return (
   <View style={styles.container}>
    <Text style={styles.text}>Om Namah Shivaya -home screen</Text>
    <TouchableOpacity style={styles.btn} onPress={()=> navigation.navigate('Profile',{userInfo})}>
        <Text style={styles.text}>Profile</Text>
    </TouchableOpacity>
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
       fontWeight:'bold' 
    },
    btn: {
        backgroundColor: "#6200ee",
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
        marginTop: 20,
      },
      btnText: {
        color: "#000",
        fontSize: 18,
        fontWeight: "600",
      },
})
export default HomeScreen