import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { COLORS } from '@/constants/colors';


export default function SignIn(){
    return(
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <Text style={{color: '#000'}}>SignIn</Text>
        </View>
    );
}