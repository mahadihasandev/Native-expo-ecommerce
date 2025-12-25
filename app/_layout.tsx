import { Stack } from "expo-router";

export default function RootLayouts(){
    return(
    <Stack>
         <Stack.Screen name="(shop)" 
        options={{headerShown:true, title:"Shopping"}} />
        
      
        <Stack.Screen name="categories" 
        options={{headerShown:true, title:"categories"}} />
        
        
         <Stack.Screen name="product" 
        options={{headerShown:true, title:"product"}} />
        <Stack.Screen name="auth" 
        options={{presentation:"modal", title:"Auth"}} />
        <Stack.Screen name="cart" 
        options={{headerShown:true, title:"Cart shop"}} />
        
    </Stack>
    )
}