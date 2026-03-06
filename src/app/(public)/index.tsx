import { View, StyleSheet, ImageBackground, Text, TouchableOpacity } from 'react-native'
import { COLORS } from './../../constants/colors'
import { Ionicons } from '@expo/vector-icons';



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
            <View style={styles.containerIcon}>
                <Ionicons name='barbell-outline' size={30} color={COLORS.primary} style={styles.icon}/>
                <Text style={styles.textIcon}>STOFIT</Text>
            </View>

            <View style={styles.overlayList}/>

            <View style={{backgroundColor:'green'}}>
              <Text style={styles.title}>SEU</Text>
              <Text style={styles.title}>LIMITE</Text>
              <Text>É APENAS</Text>
              <Text>VOCÊ</Text>
            </View>
            
            <View style={{backgroundColor:'white', width: '80%'}}>
              <Text>Ultrapasse os limites. Treinos mais inteligentes, evolução real e resultados que você pode ver todos os dias.</Text>
            </View>

            <TouchableOpacity style={{backgroundColor: 'red'}}>
              <Text>BUTTON</Text>
            </TouchableOpacity>

            <View style={{backgroundColor:'gray'}}>
              <Text>alredy have an account?</Text>
              <TouchableOpacity>
                <Text>log in</Text>
              </TouchableOpacity>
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
    paddingLeft:20,
    paddingRight:20,
    marginTop: 50,  
    flex: 1,
  },
  containerIcon:{
    alignItems: 'center',
    flexDirection:'row',
  },
  icon:{
    backgroundColor: 'rgba(29, 28, 28, 0.6)',
    padding: 2,
    paddingLeft:5,
    paddingRight:5,
    borderRadius:10,
    borderWidth:1,
    borderColor: COLORS.text
  },
  textIcon:{
    color: COLORS.titleText,
    paddingLeft: 8,
    fontWeight: 'bold',
    fontSize: 16
  },
  overlayList:{
    backgroundColor: COLORS.primary,
    width:55,
    height:4,
    marginTop: 100,
    marginBottom:40,
    borderRadius: 2
  },
  title:{
    fontSize: 50,
    color: COLORS.titleText,
  }
})