import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, SafeAreaView, Platform, useWindowDimensions } from 'react-native';
import Calculator from './src/components/Calculator';

export default function App() {
  // Hook ini otomatis mendeteksi perubahan ukuran layar (rotasi/ipad split screen)
  const { width, height } = useWindowDimensions();
  
  // Deteksi orientasi
  const isLandscape = width > height;

  return (
    <SafeAreaView style={styles.container}>
      {/* Mengirim prop isLandscape ke Calculator agar layout tombol bisa menyesuaikan 
         (Misal: tombol jadi lebih kecil saat landscape agar tidak scroll)
      */}
      <View style={[
        styles.calculatorWrapper, 
        isLandscape && styles.landscapeWrapper // Style tambahan jika landscape
      ]}>
        <Calculator isLandscape={isLandscape} screenWidth={width} />
      </View>
      
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center', // Vertikal center
    alignItems: 'center',     // Horizontal center
  },
  calculatorWrapper: {
    width: '100%',
    height: '100%',
    maxWidth: 500, // Membatasi lebar agar di iPad tidak terlalu melebar (tombol raksasa)
    justifyContent: 'flex-end', // Kalkulator biasanya mulai dari bawah
    paddingBottom: 20,
  },
  landscapeWrapper: {
    maxWidth: 800, // Di landscape, kita izinkan lebih lebar
    flexDirection: 'row', // Opsional: jika ingin hasil di kiri, tombol di kanan
    justifyContent: 'center',
    alignItems: 'center',
  }
});