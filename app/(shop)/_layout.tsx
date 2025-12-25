import { Tabs } from "expo-router"
import { SafeAreaView } from "react-native-safe-area-context"

const TabsLayout=()=>{
    return(
       <SafeAreaView>
         <Tabs>
            <Tabs.Screen name="index" options={{ title:"mains"}}/>
            <Tabs.Screen name="orders" options={{title:"orders"}}/>
        </Tabs>
       </SafeAreaView>
    )
}
export default TabsLayout