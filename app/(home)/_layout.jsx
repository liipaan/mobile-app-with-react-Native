import {Tabs } from "expo-router"
import SignOutButton from "../components/SignOutButton"
import { AntDesign, Ionicons } from "@expo/vector-icons"
export default function Layout() {
  return <Tabs screenOptions={{
    headerStyle:{
      backgroundColor:"#4362ee"
    },
    headerTitleStyle:{
      color:"#fff",
      fontWeight:"600",
      fontSize:20
    },
    headerRight:()=>(<SignOutButton/>),

    tabBarActiveTintColor:"#4362ee",
    tabBarInactiveTintColor:"#94a3b8",
    tabBarLabelStyle:{
      fontSize:12,
      fontWeight:"500"
    }
  }}>
    <Tabs.Screen name="index" options={{title:"Dashboard",tabBarIcon:({color,size})=><Ionicons name="home" color={color} size={size}/>}}/>
    <Tabs.Screen name="Add-Transaction" options={{title:"Add new",tabBarIcon:({color,size})=><AntDesign name="plus-circle" color={color} size={size}/>}}/>
    <Tabs.Screen name="Transactions" options={{title:"Transactions",tabBarIcon:({color,size})=><AntDesign name="transaction" color={color} size={size}/>}}/>
  </Tabs>
}