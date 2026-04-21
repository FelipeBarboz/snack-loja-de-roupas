import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/header';

const HomeScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Header logo={require('../assets/images/logo.jpg')} />
      
      <Image 
        source={require('../assets/images/banner.jpg')} 
        style={styles.banner}
        resizeMode="cover"
        />
      
      
      <View style={styles.content}>
        <Text style={styles.title}>StarBoy, confiança além das estrelas</Text>
        <Text style={styles.text}>
          Eleve seu estilo ao próximo nível.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,           
    backgroundColor: '#fff',
  },
  banner: {
    width: '100%',    
    height: 200,     
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  text:{
    color:'#bcbcbc',
    textAlign: 'center'
    }
});

export default HomeScreen;