import { useFonts } from "expo-font";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold
} from "@expo-google-fonts/inter";


import {
  Oswald_400Regular,
  Oswald_500Medium
} from "@expo-google-fonts/oswald";

import {
  Montserrat_400Regular, 
  Montserrat_300Light, 
  Montserrat_700Bold,
  Montserrat_800ExtraBold } 
  from '@expo-google-fonts/montserrat';


export function useAppFonts() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Oswald_400Regular,
    Oswald_500Medium,
    Montserrat_400Regular, 
    Montserrat_300Light, 
    Montserrat_700Bold,
    Montserrat_800ExtraBold
  });

  return fontsLoaded;
}