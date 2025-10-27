import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import HomeScreen from "../screens/home";
import CreateScreen from "../screens/create";
import FolderScreen from "../screens/folder";

const Stack = createNativeStackNavigator();
export const ScreenNavigator =()=> {
  return(
    <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Folder" component={FolderScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Create" component={CreateScreen} />
      </Stack.Navigator>
  )
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <ScreenNavigator />
    </NavigationContainer>
  )
}