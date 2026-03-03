import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { COLORS } from '@/constants/colors';


export default function ForgotPassword(){
    return(
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <Text style={{color: '#000'}}>ForgotPassword</Text>
        </View>
    );
}