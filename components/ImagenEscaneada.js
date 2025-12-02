import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native';

const ScannedImageList = ({
  images,
  onDelete,
  onChangeUseCropped,
  onRetake,
  onExportPdf,
}) => {
  const renderItem = ({ item }) => {
    const uriToShow =
      item.useCropped && item.croppedUri ? item.croppedUri : item.originalUri;

    return (
      <View style={styles.imageCard}>
        <Image source={{ uri: uriToShow }} style={styles.thumbnail} />
        <View style={styles.info}>
          <Text style={styles.imageTitle}>Imagen #{item.id.slice(-4)}</Text>

          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.smallButton, styles.deleteButton]}
              onPress={() => onDelete(item.id)}
            >
              <Text style={[styles.smallButtonText, styles.deleteButtonText]}>
                Quitar
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.smallButton}
              onPress={() => onRetake(item.id)}
            >
              <Text style={styles.smallButtonText}>Volver a escanear</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.wrapper}>
      <View className="headerRow" style={styles.headerRow}>
        <Text style={styles.title}>Imágenes escaneadas</Text>
        <TouchableOpacity style={styles.exportButton} onPress={onExportPdf}>
          <Text style={styles.exportButtonText}>Exportar PDF</Text>
        </TouchableOpacity>
      </View>

      {images.length === 0 ? (
        <Text style={styles.emptyText}>Aún no hay imágenes escaneadas.</Text>
      ) : (
        <FlatList
          data={images}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          scrollEnabled={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    elevation: 3,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyText: {
    fontSize: 14,
    color: '#666',
  },
  imageCard: {
    flexDirection: 'row',
    marginTop: 10,
    paddingVertical: 6,
    borderTopWidth: 0.5,
    borderTopColor: '#ddd',
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  imageTitle: {
    fontWeight: 'bold',
  },
  imageSubtitle: {
    fontSize: 12,
    color: '#555',
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    marginTop: 4,
  },
  smallButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#004aad',
    marginRight: 6,
  },
  smallButtonActive: {
    backgroundColor: '#004aad',
  },
  smallButtonText: {
    fontSize: 11,
    color: '#004aad',
  },
  smallButtonTextActive: {
    color: '#fff',
  },
  deleteButton: {
    borderColor: '#d32f2f',
  },
  deleteButtonText: {
    color: '#d32f2f',
  },
  exportButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#004aad',
  },
  exportButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default ScannedImageList;
