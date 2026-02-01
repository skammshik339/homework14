import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');
const BUTTON_SIZE = width / 4 - 20;

export default function App() {
  const [displayValue, setDisplayValue] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const handleNumberPress = (num: string) => {
    if (waitingForOperand) {
      setDisplayValue(num);
      setWaitingForOperand(false);
    } else {
      setDisplayValue(displayValue === '0' ? num : displayValue + num);
    }
  };

  const handleOperatorPress = (op: string) => {
    const currentValue = parseFloat(displayValue);
    
    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operator) {
      const result = calculate();
      setDisplayValue(String(result));
      setPreviousValue(result);
    }
    
    setWaitingForOperand(true);
    setOperator(op);
  };

  const calculate = () => {
    const current = parseFloat(displayValue);
    const previous = previousValue || 0;

    switch (operator) {
      case '+': return previous + current;
      case '-': return previous - current;
      case '×': return previous * current;
      case '÷': return previous / current;
      case '^': return Math.pow(previous, current);
      case '%': return (previous * current) / 100;
      default: return current;
    }
  };

  const handleEquals = () => {
    if (!operator || previousValue === null) return;
    
    const result = calculate();
    setDisplayValue(String(result));
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(true);
  };

  const handleClear = () => {
    setDisplayValue('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  const handleDelete = () => {
    if (displayValue.length === 1 || (displayValue.length === 2 && displayValue.startsWith('-'))) {
      setDisplayValue('0');
    } else {
      setDisplayValue(displayValue.slice(0, -1));
    }
  };

  const handleDecimal = () => {
    if (!displayValue.includes('.')) {
      setDisplayValue(displayValue + '.');
    }
  };

  const Button = ({ label, onPress, isOperator = false, isEquals = false, isDelete = false }: any) => {
    let backgroundColor = '#333';
    let textColor = '#FFF';
    let fontSize = 32;

    if (isOperator || isEquals) {
      backgroundColor = '#FF9500';
    }
    if (isDelete) {
      backgroundColor = '#A5A5A5';
      textColor = '#000';
      fontSize = 28;
    }
    if (isEquals) {
      fontSize = 36;
    }

    return (
      <TouchableOpacity
        style={[styles.button, { backgroundColor }]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Text style={[styles.buttonText, { color: textColor, fontSize }]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.displayText}>
          {displayValue}
        </Text>
      </View>

      <View style={styles.buttons}>
        <View style={styles.row}>
          <Button label="C" onPress={handleClear} isOperator />
          <Button label="^" onPress={() => handleOperatorPress('^')} isOperator />
          <Button label="%" onPress={() => handleOperatorPress('%')} isOperator />
          <Button label="÷" onPress={() => handleOperatorPress('÷')} isOperator />
        </View>

        <View style={styles.row}>
          <Button label="7" onPress={() => handleNumberPress('7')} />
          <Button label="8" onPress={() => handleNumberPress('8')} />
          <Button label="9" onPress={() => handleNumberPress('9')} />
          <Button label="×" onPress={() => handleOperatorPress('×')} isOperator />
        </View>

        <View style={styles.row}>
          <Button label="4" onPress={() => handleNumberPress('4')} />
          <Button label="5" onPress={() => handleNumberPress('5')} />
          <Button label="6" onPress={() => handleNumberPress('6')} />
          <Button label="-" onPress={() => handleOperatorPress('-')} isOperator />
        </View>

        <View style={styles.row}>
          <Button label="1" onPress={() => handleNumberPress('1')} />
          <Button label="2" onPress={() => handleNumberPress('2')} />
          <Button label="3" onPress={() => handleNumberPress('3')} />
          <Button label="+" onPress={() => handleOperatorPress('+')} isOperator />
        </View>

        <View style={styles.row}>
          <Button label="<-" onPress={handleDelete} isDelete />
          <Button label="0" onPress={() => handleNumberPress('0')} />
          <Button label="." onPress={handleDecimal} />
          <Button label="=" onPress={handleEquals} isEquals />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  display: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
  },
  displayText: {
    color: '#FFF',
    fontSize: 60,
    fontWeight: '300',
  },
  buttons: {
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontWeight: '500',
  },
});