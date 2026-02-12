import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Debt } from '../types/debt';
import { validateDebt } from '../utils/debtCalculation';
import { v4 as uuidv4 } from 'uuid';

interface DebtFormProps {
  debt?: Debt;
  onSave: (debt: Debt) => void;
  onCancel: () => void;
}

const DebtForm: React.FC<DebtFormProps> = ({ debt, onSave, onCancel }) => {
  const [name, setName] = useState(debt?.name || '');
  const [principal, setPrincipal] = useState(debt?.principal.toString() || '');
  const [annualRate, setAnnualRate] = useState(debt?.annualRate.toString() || '');
  const [monthlyPayment, setMonthlyPayment] = useState(debt?.monthlyPayment.toString() || '');
  const [lender, setLender] = useState(debt?.lender || '');
  const [memo, setMemo] = useState(debt?.memo || '');

  const handleSave = () => {
    const debtData: Partial<Debt> = {
      name: name.trim(),
      principal: parseFloat(principal),
      annualRate: parseFloat(annualRate),
      monthlyPayment: parseFloat(monthlyPayment),
      lender: lender.trim() || undefined,
      memo: memo.trim() || undefined,
    };

    const error = validateDebt(debtData);
    if (error) {
      Alert.alert('入力エラー', error);
      return;
    }

    const now = new Date();
    const savedDebt: Debt = {
      id: debt?.id || uuidv4(),
      name: debtData.name!,
      principal: debtData.principal!,
      annualRate: debtData.annualRate!,
      monthlyPayment: debtData.monthlyPayment!,
      lender: debtData.lender,
      memo: debtData.memo,
      startDate: debt?.startDate,
      createdAt: debt?.createdAt || now,
      updatedAt: now,
    };

    onSave(savedDebt);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>{debt ? '借金を編集' : '借金を追加'}</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            借金名 <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="例: クレジットカードA"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            現在の元本（円） <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            value={principal}
            onChangeText={setPrincipal}
            placeholder="例: 1000000"
            keyboardType="numeric"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            年利（%） <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            value={annualRate}
            onChangeText={setAnnualRate}
            placeholder="例: 15"
            keyboardType="decimal-pad"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            毎月の返済額（円） <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            value={monthlyPayment}
            onChangeText={setMonthlyPayment}
            placeholder="例: 50000"
            keyboardType="numeric"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>借入先（任意）</Text>
          <TextInput
            style={styles.input}
            value={lender}
            onChangeText={setLender}
            placeholder="例: A銀行"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>メモ（任意）</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={memo}
            onChangeText={setMemo}
            placeholder="メモを入力"
            multiline
            numberOfLines={4}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
            <Text style={styles.cancelButtonText}>キャンセル</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>保存</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  formContainer: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  required: {
    color: '#d32f2f',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
    marginBottom: 32,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#2196F3',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default DebtForm;
