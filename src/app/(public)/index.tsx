import { View, StyleSheet, ImageBackground, Text } from 'react-native'
import { COLORS } from './../../constants/colors'
import FontAwesome from '@react-native-vector-icons/fontawesome'

export default function Public() {

  const imageWallpaper = require('./../../assets/gymwall.jpg')

  return (
    <View style={styles.container}>
      
      <ImageBackground
        source={imageWallpaper}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.overlay} />
        <View style={styles.containerSecond}>
            <View style={{flexDirection:'row', alignItems:'center'}}>
                <FontAwesome name='diamond' size={30} color={COLORS.primary} style={styles.icon}/>
                <Text style={{color:'#fff', paddingLeft: 10}}>TESTE</Text>
            </View>
        </View>
       

      </ImageBackground>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  background: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  containerSecond:{
    paddingLeft: 15,
    marginTop: 50
  },
  icon:{
    
  }
})