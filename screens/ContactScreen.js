import React from 'react';
import { View, Text, StyleSheet, Linking, TouchableOpacity } from 'react-native';
// Linking: para abrir URLs externas
// TouchableOpacity: botão que diminui opacidade quando pressionado
import { Ionicons } from '@expo/vector-icons'; // Ícones
import Header from '../components/header';

const ContactScreen = () => {
  const handleEmailPress = (param) => {
    if(param =="face"){
      Linking.openURL('https://www.facebook.com/minello.roberto');
    }else if(param =="insta"){
      Linking.openURL('https://www.instagram.com/odavyjones/?hl=pt-br');
    }
  };

  return (
    <View style={styles.container}>
      <Header logo={require('../assets/images/logo.jpg')} />
      
      <View style={styles.content}>
        <Text style={styles.title}>Entre em Contato</Text>
        
        <TouchableOpacity 
          style={styles.contactItem} 
          onPress={handleEmailPress("1")}   
        >
        {/* Botão clicável */}
          <Ionicons name="mail" size={24} color="#000000" />
          <Text style={styles.contactText}>starboy@hotmail.com.br</Text>
        </TouchableOpacity>
        
        {/* ... outros botões de contato */}
        
        <View style={styles.socialMedia}>
  {/* Botão Facebook */}
  <TouchableOpacity style={styles.socialIcon} onPress={() => handleEmailPress("face")}>
    <Ionicons name="logo-facebook" size={32} color="#3b5998" />
  </TouchableOpacity>

  {/* Botão Instagram */}
  <TouchableOpacity style={styles.socialIcon} onPress={() => handleEmailPress("insta")}>
    <Ionicons name="logo-instagram" size={32} color="#e1306c" />
  </TouchableOpacity>
</View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  contactText: {
    fontSize: 16,
    marginLeft: 15,
    color: '#333',
  },
  socialMedia: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },
  socialIcon: {
    marginHorizontal: 15,
  },
});


export default ContactScreen;