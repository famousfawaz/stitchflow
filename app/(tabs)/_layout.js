import { Tabs } from "expo-router";
 export default function _Layout(){
    <Tabs>
    <Tabs.Screen 
    name="homepage"
    options={{
        headerShown:true,
        tittle:"feed"
    }}
    />
    <Tabs.Screen
    name="measurement"
    options={{
        headerShown:true,
        tittle:"measurement"
    }}
    />
    <Tabs.Screen
    name="history"
    options={{
        headerShown:true,
        tittle:"history"
    }}
    />
    <Tabs.Screen
    name="settings"
    oiptions={{
        headerShown:true,
        tittle:"settings"
    }}/>
</Tabs>

}