import { ClerkProvider, SignedIn, SignedOut } from '@clerk/clerk-expo'
import { tokenCache } from '@clerk/clerk-expo/token-cache'
import {  Stack } from 'expo-router'
import{Provider} from "react-redux"
import {store} from "../redux/store"
export default function RootLayout() {
  return (
    <Provider store={store}>
    <ClerkProvider tokenCache={tokenCache}>
      <SignedIn>
        <Stack screenOptions={{headerShown:false}}>
        <Stack.Screen name="(home)"/>
        </Stack>
      </SignedIn>
      <SignedOut>
        <Stack  screenOptions={{headerShown:false}}>
        <Stack.Screen name="(auth)"/>
        </Stack>
      </SignedOut>
    </ClerkProvider>
    </Provider>
  )
}