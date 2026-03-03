import { Tabs } from "expo-router";



export default function TabsApp(){
    return(
        <Tabs>
            <Tabs.Screen  name="home"/>
            <Tabs.Screen  name="exercises"/>
            <Tabs.Screen  name="diet"/>
            <Tabs.Screen  name="imc"/>
            <Tabs.Screen  name="perfil"/>
        </Tabs>
    )
}