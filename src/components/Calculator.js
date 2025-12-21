import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, useWindowDimensions } from 'react-native';
import { tambah, kurang, kali, bagi } from '../mathFunctions';

const Calculator = () => {
  // 1. Hook untuk mendeteksi ukuran layar secara real-time
  const { width, height } = useWindowDimensions();

  // LOGIKA RESPONSIF:
  // Ambil sisi terpendek (agar muat di landscape) dan batasi maksimal 500px (agar tidak raksasa di iPad)
  const isLandscape = width > height;
  const sizeRef = Math.min(width, height, 500); 
  
  // Hitung ukuran tombol: (Lebar Layar - Total Margin) / 4 kolom
  // Kita kurangi 40px untuk padding kiri-kanan container dan gap antar tombol
  const btnSize = Math.floor((sizeRef - 40) / 4);
  
  // Hitung ukuran font agar proporsional dengan tombol
  const fontSizeNum = btnSize * 0.4; // 40% dari ukuran tombol
  const fontSizeOps = btnSize * 0.35;

  // Style dinamis untuk tombol
  const dynamicBtnStyle = {
    width: btnSize,
    height: btnSize,
    borderRadius: btnSize / 2,
    margin: 5, // Jarak antar tombol
  };

  const dynamicZeroStyle = {
    width: (btnSize * 2) + 10, // Lebar 2 tombol + 1x margin (10px total gap dari margin 5 kiri+kanan)
    borderRadius: btnSize / 2,
    margin: 5,
    paddingLeft: btnSize * 0.35, // Agar angka 0 agak ke kiri (seperti kalkulator iOS)
    alignItems: 'flex-start',
  };

  // --- LOGIKA KALKULATOR ASLI ANDA ---
  const [display, setDisplay] = useState('0');
  const [previousNumber, setPreviousNumber] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const formatNumber = (num) => {
    if (num === null || num === undefined || num === '') return '0';
    const numStr = String(num);
    const parts = numStr.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return parts.join(',');
  };

  const inputNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      const cleanDisplay = display.replace(/\./g, '').replace(',', '.');
      const newDisplay = cleanDisplay === '0' ? String(num) : cleanDisplay + num;
      setDisplay(formatNumber(newDisplay));
    }
  };

  const inputOperation = (nextOperation) => {
    const cleanDisplay = display.replace(/\./g, '').replace(',', '.');
    const inputValue = parseFloat(cleanDisplay);

    if (previousNumber === null) {
      setPreviousNumber(inputValue);
    } else if (operation) {
      const currentValue = previousNumber || 0;
      const newValue = calculate(currentValue, inputValue, operation);
      setDisplay(formatNumber(newValue));
      setPreviousNumber(newValue);
    }
    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstOperand, secondOperand, operation) => {
    try {
      switch (operation) {
        case '+': return tambah(firstOperand, secondOperand);
        case '-': return kurang(firstOperand, secondOperand);
        case '*': return kali(firstOperand, secondOperand);
        case '/': return bagi(firstOperand, secondOperand);
        default: return secondOperand;
      }
    } catch (error) {
      Alert.alert('Error', error.message);
      return 0;
    }
  };

  const performCalculation = () => {
    const cleanDisplay = display.replace(/\./g, '').replace(',', '.');
    const inputValue = parseFloat(cleanDisplay);

    if (previousNumber !== null && operation) {
      const newValue = calculate(previousNumber, inputValue, operation);
      setDisplay(formatNumber(newValue));
      setPreviousNumber(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousNumber(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  // --- TAMPILAN (JSX) ---
  return (
    <View style={styles.container}>
      {/* Area Display */}
      <View style={[styles.displayContainer, { width: isLandscape ? sizeRef : '100%' }]}>
        <Text 
            style={[styles.display, { fontSize: isLandscape ? 50 : 70 }]} // Font mengecil sedikit jika landscape
            numberOfLines={1} 
            adjustsFontSizeToFit
            testID="display"
        >
          {display}
        </Text>
      </View>

      {/* Area Tombol */}
      {/* Kita set width container tombol agar sama dengan perhitungan sizeRef */}
      <View style={[styles.buttonContainer, { width: isLandscape ? 'auto' : '100%', maxWidth: 500 }]}>
        
        {/* Row 1: AC, +/-, %, ÷ */}
        <View style={styles.row}>
          <TouchableOpacity style={[styles.button, styles.functionButton, dynamicBtnStyle]} onPress={clear} testID="clear-button">
            <Text style={[styles.textBase, styles.textBlack, { fontSize: fontSizeOps }]}>AC</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.functionButton, dynamicBtnStyle]} onPress={() => {}} testID="plus-minus-button">
            <Text style={[styles.textBase, styles.textBlack, { fontSize: fontSizeOps }]}>+/-</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.functionButton, dynamicBtnStyle]} onPress={() => {}} testID="percent-button">
            <Text style={[styles.textBase, styles.textBlack, { fontSize: fontSizeOps }]}>%</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.operatorButton, dynamicBtnStyle]} onPress={() => inputOperation('/')} testID="divide-button">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeOps }]}>÷</Text>
          </TouchableOpacity>
        </View>

        {/* Row 2: 7, 8, 9, × */}
        <View style={styles.row}>
          <TouchableOpacity style={[styles.button, styles.numberButton, dynamicBtnStyle]} onPress={() => inputNumber(7)} testID="number-7">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeNum }]}>7</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.numberButton, dynamicBtnStyle]} onPress={() => inputNumber(8)} testID="number-8">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeNum }]}>8</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.numberButton, dynamicBtnStyle]} onPress={() => inputNumber(9)} testID="number-9">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeNum }]}>9</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.operatorButton, dynamicBtnStyle]} onPress={() => inputOperation('*')} testID="multiply-button">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeOps }]}>×</Text>
          </TouchableOpacity>
        </View>

        {/* Row 3: 4, 5, 6, - */}
        <View style={styles.row}>
          <TouchableOpacity style={[styles.button, styles.numberButton, dynamicBtnStyle]} onPress={() => inputNumber(4)} testID="number-4">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeNum }]}>4</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.numberButton, dynamicBtnStyle]} onPress={() => inputNumber(5)} testID="number-5">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeNum }]}>5</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.numberButton, dynamicBtnStyle]} onPress={() => inputNumber(6)} testID="number-6">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeNum }]}>6</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.operatorButton, dynamicBtnStyle]} onPress={() => inputOperation('-')} testID="subtract-button">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeOps }]}>−</Text>
          </TouchableOpacity>
        </View>

        {/* Row 4: 1, 2, 3, + */}
        <View style={styles.row}>
          <TouchableOpacity style={[styles.button, styles.numberButton, dynamicBtnStyle]} onPress={() => inputNumber(1)} testID="number-1">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeNum }]}>1</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.numberButton, dynamicBtnStyle]} onPress={() => inputNumber(2)} testID="number-2">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeNum }]}>2</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.numberButton, dynamicBtnStyle]} onPress={() => inputNumber(3)} testID="number-3">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeNum }]}>3</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.operatorButton, dynamicBtnStyle]} onPress={() => inputOperation('+')} testID="add-button">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeOps }]}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Row 5: 0, ., = */}
        <View style={styles.row}>
          <TouchableOpacity style={[styles.button, styles.numberButton, dynamicZeroStyle]} onPress={() => inputNumber(0)} testID="number-0">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeNum }]}>0</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.numberButton, dynamicBtnStyle]} onPress={() => inputNumber('.')} testID="decimal-button">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeNum }]}>.</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.operatorButton, dynamicBtnStyle]} onPress={performCalculation} testID="equals-button">
            <Text style={[styles.textBase, styles.textWhite, { fontSize: fontSizeOps }]}>=</Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center', // Center horizontal untuk iPad/Web
    justifyContent: 'flex-end', // Tombol selalu mulai dari bawah
  },
  displayContainer: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexGrow: 1, // Mengisi ruang kosong di atas tombol
  },
  display: {
    color: '#fff',
    fontWeight: '200',
    textAlign: 'right',
  },
  buttonContainer: {
    paddingBottom: 20,
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center', // Center row buttons
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Warna-warna tombol
  numberButton: {
    backgroundColor: '#333333',
  },
  functionButton: {
    backgroundColor: '#a6a6a6',
  },
  operatorButton: {
    backgroundColor: '#ff9500',
  },
  // Style Text Helper
  textBase: {
    fontWeight: '500',
  },
  textWhite: {
    color: '#ffffff',
  },
  textBlack: {
    color: '#000000',
  },
});

export default Calculator;