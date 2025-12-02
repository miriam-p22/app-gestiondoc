import React from 'react';
import { View, Text, Image, StyleSheet,StatusBar, Platform } from 'react-native';

const TopBar = () => {
  return (
    <View style={[styles.container,
        { paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0 }
      ]} //CON ELLO SE ADAPTA EL TOPBAR PARA MOSTRARSE DEBAJO DEL STATUS BAR DE ANDROID
    >
      <Image
        source={require('../assets/iconTlahuapan.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.title}>Escaneo de Documentos</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 80,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },
  logo: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default TopBar;
