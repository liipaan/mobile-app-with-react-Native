import { useClerk } from '@clerk/clerk-expo'
import * as Linking from 'expo-linking'
import { Text, TouchableOpacity } from 'react-native'
import {Ionicons} from "@expo/vector-icons"
import { router } from 'expo-router'
 const SignOutButton = () => {
  // Use `useClerk()` to access the `signOut()` function
  const { signOut } = useClerk()
  const handleSignOut = async () => {
    try {
      await signOut()
      // Redirect to your desired page
      router.replace("/(auth)/sign-in")
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2))
    }
  }
  return (
    <TouchableOpacity onPress={handleSignOut}>
      <Ionicons name='log-out-outline' size={30} style={{paddingRight:10}}color="#ffff"/>
    </TouchableOpacity>
  )
}
export default SignOutButton