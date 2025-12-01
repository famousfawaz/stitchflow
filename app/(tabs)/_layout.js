import { Tabs } from "expo-router";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
 export default function _Layout(){
    return(
    <Tabs>
        <Tabs.Screen 
        name="homepage"
        options={{
            tittle:"feed",
            headerShown:true,
            tabBaricon:() => <MaterialCommunityIcons name="home-heart" size={24} color="black"/>
        }}
        />
        <Tabs.Screen
        name="measurements"
        options={{
            tittle:"measurement",
            headerShown:true,
            tabBarIcon:() =>  <MaterialCommunityIcons name="tape-measure"  size={24} color="black"/>
        }}
        />
        <Tabs.Screen
        name="history"
        options={{
            headerShown:true,
            tittle:"history",
            tabBarIcon:() =>  <MaterialCommunityIcons name="history" size={24} color="black" />
        }}
        />
        <Tabs.Screen
        name="settings"
        oiptions={{
            headerShown:true,
            tittle:"settings",
            tabBarIcon:() =>  <Ionicons name="settings" size={24} color="black"/>
        }}/>
</Tabs>
    )

}