import { StyleSheet, Text, View } from 'react-native'
import React from 'react'


export const styles = StyleSheet.create({
    title:{
        alignSelf:'center',
        fontWeight:'700',
        marginBottom:8,
        fontSize:25
    },
    inputStyle:{
        borderWidth:1,
        width:300,
        alignSelf:'center',
        borderColor:'#00ddff',
        borderRadius:10,
        marginBottom:10
    },
    buttonStyle:{
        borderWidth:1,
        width:150,
        alignItems:'center',
        alignSelf:'center',
        backgroundColor:'#00ddff',
        borderRadius:10
    },
    buttonText:{
        fontSize:20,
        color:'#ffff'
    },
    outputStyle:{
        alignSelf:'center',
        marginBottom:10
    },
    errorText:{
        color:'#ff0000',
        textAlign:'center',
        marginBottom:10
    }

})
