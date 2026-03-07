import { View, StyleSheet, ImageBackground, Text, TouchableOpacity } from 'react-native'
import { COLORS } from './../../constants/colors'
import { Ionicons } from '@expo/vector-icons';
import { typography } from '../../../theme/typography';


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

            <View style={{flexDirection:'row'}}>
                <Text style={[styles.title, typography.title]}>SEU</Text>
                <Text style={[styles.title, typography.title]}>LIMITE</Text>
            </View>
            <View style={{flexDirection:'column', marginBottom: 30}}>
                <Text style={[typography.subtitle, {color: COLORS.text, marginTop: -20}]}>É APENAS</Text>
                <Text style={[typography.title, {color: COLORS.primary, marginTop: -20}]}>VOCÊ</Text>
            </View>
            
            
            <View style={{width: '80%', marginBottom: 30,}}>
              <Text style={[typography.body, {color: '#fff'}]}>Ultrapasse os limites. Treinos mais inteligentes, evolução real e resultados que você pode ver todos os dias.</Text>
            </View>
    
            <View style={{flex: 1, justifyContent:'space-around'}}>
              <View>
                
              </View>
              <View>
                <TouchableOpacity style={styles.btn}>
                  <Text style={[styles.btnText, typography.body]}>COMECE AGORA</Text>
                  <Ionicons name='arrow-forward-outline' size={20} color={COLORS.card}/>
                </TouchableOpacity>

                <View style={{backgroundColor:'gray'}}>
                  <Text>alredy have an account?</Text>
                  <TouchableOpacity>
                    <Text>log in</Text>
                  </TouchableOpacity>
                </View>
              </View>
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
    color: COLORS.titleText,
    paddingRight: 10
  },
  btn:{
    backgroundColor: COLORS.primary,
    padding: 15,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 8
  },
  btnText:{
    color: COLORS.blackText,
    fontWeight: 'bold'
  },
})