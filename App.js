import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as ImageManipulator from 'expo-image-manipulator';

import TopBar from './components/TopBar';
import CameraScanner from './components/CameraScanner';
import ScannedImageList from './components/ImagenEscaneada';
import ScanForm from './components/Formulario';

export default function App() {
  const [isSplashVisible, setIsSplashVisible] = useState(true);
  const [images, setImages] = useState([]); 
  const [imageToReplaceId, setImageToReplaceId] = useState(null);

  // Splash Screen de 1 segundos
  useEffect(() => {
    const timer = setTimeout(() => setIsSplashVisible(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Captura de foto desde la cámara
  const handleCapture = async (photo) => {
    try {
      if (!photo?.uri || !photo.width || !photo.height) {
        Alert.alert('Error', 'No se pudo obtener la foto de la cámara.');
        return;
      }

      // Recorte automático 
      const size = Math.min(photo.width, photo.height);
      const cropConfig = {
        originX: (photo.width - size) / 2,
        originY: (photo.height - size) / 2,
        width: size,
        height: size,
      };

      const cropped = await ImageManipulator.manipulateAsync(
        photo.uri,
        [{ crop: cropConfig }],
        { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG }
      );

      const newImage = {
        id: Date.now().toString(),
        originalUri: photo.uri,
        croppedUri: cropped.uri,
        useCropped: true, // por defecto usa el recorte
      };

      setImages((prev) => {
        // Reemplazo de imagen existente
        if (imageToReplaceId) {
          return prev.map((img) =>
            img.id === imageToReplaceId ? { ...newImage, id: imageToReplaceId } : img
          );
        }
        // Imagen nueva
        return [...prev, newImage];
      });

      setImageToReplaceId(null);
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Ocurrió un problema al procesar la imagen.');
    }
  };

  const handleDeleteImage = (id) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  // Permitir cambiar entre recorte automático y original
  const handleUseCroppedChange = (id, useCropped) => {
    setImages((prev) =>
      prev.map((img) =>
        img.id === id ? { ...img, useCropped } : img
      )
    );
  };

  // Volver a escanear una imagen
  const handleRetakeRequest = (id) => {
    setImageToReplaceId(id);
    Alert.alert(
      'Volver a escanear',
      'Presiona el botón "Escanear" para reemplazar esta imagen.'
    );
  };

  // Botón Exportar PDF 
  const handleExportPdf = () => {
    if (images.length === 0) {
      Alert.alert('Sin imágenes', 'Primero debes escanear al menos una imagen.');
      return;
    }

    Alert.alert(
      'Exportar a PDF'
    );
  };

  // Envío del formulario 
  const handleSubmitForm = (data) => {
    const { asunto, numOficio, tipo } = data;

    if (!asunto || !numOficio || !tipo) {
      Alert.alert('Formulario incompleto', 'Completa todos los campos del formulario.');
      return;
    }

    // Aquí irá el backend para el envio al sistema
    Alert.alert(
      'Enviar al sistema'
    );
  };

  // Pantalla de splash
  if (isSplashVisible) {
    return (
      <View style={styles.splashContainer}>
        <Image
          source={require('./assets/iconTlahuapan.png')}
          style={styles.splashLogo}
          resizeMode="contain"
        />
        <Text style={styles.splashText}>TLAHUAPAN</Text>
        <ActivityIndicator size="large" color="#ffffff" />
        <StatusBar style="light" />
      </View>
    );
  }

  // Pantalla principal
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <TopBar />
      <ScrollView contentContainerStyle={styles.content}>
        <CameraScanner
          onCapture={handleCapture}
          isReplacing={!!imageToReplaceId}
        />

        <ScannedImageList
          images={images}
          onDelete={handleDeleteImage}
          onChangeUseCropped={handleUseCroppedChange}
          onRetake={handleRetakeRequest}
          onExportPdf={handleExportPdf}
        />

        <ScanForm onSubmit={handleSubmitForm} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  // Splash Screen
  splashContainer: {
    flex: 1,
    backgroundColor: '#B0BB94',
    //'#B8BB94',
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashLogo: {
    width: 200,
    height: 200,
    marginBottom: 16,
  },
  splashText: {
    color: '#fff',
    fontSize: 20,
    marginBottom: 16,
    fontWeight: 'bold',
  },

  // Principal
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
});
