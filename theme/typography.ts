import { StyleSheet } from "react-native";
import { fonts } from "./fonts";


export const typography = StyleSheet.create({
  title: {
    fontFamily: fonts.bodyBold,
    fontSize: 50,
  },

  subtitle: {
    fontFamily: fonts.bodyBold,
    fontSize: 40
  },

  body: {
    fontFamily: fonts.body,
    fontSize: 16
  }
});