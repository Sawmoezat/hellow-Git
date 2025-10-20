import React from 'react'
import { View,Text, Pressable, ActivityIndicator} from 'react-native'
import { ViewStyle } from 'react-native';
type buttonSize="sm"|"md"|"lg";
type shadeF="sec"|"destructive"|"loding";
interface buttonPro{
    title:String;
size?:buttonSize;
shade?:shadeF;
loading?:Boolean;

}
const buttonStyle:Record<buttonSize,{h:number;p:number;fontSize:number;bg:string;bdr:number;} >={
    sm:{h:14,p:14,fontSize:14,bg:"silver",bdr:8},
    md:{h:28,p:28,fontSize:28,bg:"silver",bdr:8},
    lg:{h:38,p:38,fontSize:38,bg:"silver",bdr:8},

};

const Button = ({title,size="md",shade="sec",loading=false}:buttonPro) => {
  function shadeFc():ViewStyle{
    switch(shade){
case "sec":return{backgroundColor:"red"};
case "destructive":return{backgroundColor:"blue"};
case "loding":return{backgroundColor:"green"};
default:case "sec":return{backgroundColor:"red"}
    }
  };
    return (
    <Pressable>
        <Text style={[shadeFc(),{fontSize: buttonStyle[size].fontSize,padding:buttonStyle[size].p,borderRadius:buttonStyle[size].bdr,margin:4 ,opacity:loading?.6:1}]}>{loading?<ActivityIndicator/>: title}</Text>
        
    </Pressable>
  )
}

export default Button
