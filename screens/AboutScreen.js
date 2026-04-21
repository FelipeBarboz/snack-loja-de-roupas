import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/header';

const AboutScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Header logo={require('../assets/images/logo.jpg')} />
      
      <View style={styles.content}>
        <Text style={styles.title}>Sobre Nossa Marca</Text>
        
        <Image 
          source={require('../assets/images/about.jpg')} 
          style={styles.image}
          resizeMode="cover"
        />
        
        <Text style={styles.text}>
          Desde 2001, a Starboy traduz a essência do homem contemporâneo em peças de alta qualidade. Nossa trajetória é pautada por um propósito claro:   
          entregar excelência sem comprometer o futuro. Acreditamos que o verdadeiro luxo reside na união entre o design impecável e a responsabilidade   
          socioambiental, transformando o consumo em um ato de consciência e respeito ao meio ambiente.
        </Text>
        
        <Text style={styles.subtitle}>Nossos Valores</Text>
        <Text style={styles.text}>
          • Qualidade acima de tudo{"\n"}
          • Sustentabilidade{"\n"}
          • Inovação constante{"\n"}
          • Satisfação do cliente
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
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#333',
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#666',
    marginBottom: 15,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 20,
  },
});

export default AboutScreen;