import AsyncStorage from '@react-native-async-storage/async-storage';
import { Debt } from '../types/debt';

const DEBTS_STORAGE_KEY = '@debts';

/**
 * 全ての借金データを取得
 * @returns 借金データの配列
 */
export const loadDebts = async (): Promise<Debt[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(DEBTS_STORAGE_KEY);
    if (jsonValue === null) {
      return [];
    }

    const debts = JSON.parse(jsonValue);

    // 日付文字列をDateオブジェクトに変換
    return debts.map((debt: any) => ({
      ...debt,
      createdAt: new Date(debt.createdAt),
      updatedAt: new Date(debt.updatedAt),
      startDate: debt.startDate ? new Date(debt.startDate) : undefined,
    }));
  } catch (error) {
    console.error('Error loading debts:', error);
    return [];
  }
};

/**
 * 借金データを保存
 * @param debts 借金データの配列
 */
export const saveDebts = async (debts: Debt[]): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(debts);
    await AsyncStorage.setItem(DEBTS_STORAGE_KEY, jsonValue);
  } catch (error) {
    console.error('Error saving debts:', error);
    throw error;
  }
};

/**
 * 新しい借金を追加
 * @param debt 追加する借金データ
 * @returns 更新後の借金データ配列
 */
export const addDebt = async (debt: Debt): Promise<Debt[]> => {
  const debts = await loadDebts();
  const updatedDebts = [...debts, debt];
  await saveDebts(updatedDebts);
  return updatedDebts;
};

/**
 * 借金データを更新
 * @param updatedDebt 更新する借金データ
 * @returns 更新後の借金データ配列
 */
export const updateDebt = async (updatedDebt: Debt): Promise<Debt[]> => {
  const debts = await loadDebts();
  const updatedDebts = debts.map((debt) =>
    debt.id === updatedDebt.id ? updatedDebt : debt
  );
  await saveDebts(updatedDebts);
  return updatedDebts;
};

/**
 * 借金データを削除
 * @param debtId 削除する借金のID
 * @returns 更新後の借金データ配列
 */
export const deleteDebt = async (debtId: string): Promise<Debt[]> => {
  const debts = await loadDebts();
  const updatedDebts = debts.filter((debt) => debt.id !== debtId);
  await saveDebts(updatedDebts);
  return updatedDebts;
};

/**
 * IDで特定の借金データを取得
 * @param debtId 借金のID
 * @returns 借金データ（見つからない場合はundefined）
 */
export const getDebtById = async (debtId: string): Promise<Debt | undefined> => {
  const debts = await loadDebts();
  return debts.find((debt) => debt.id === debtId);
};

/**
 * 全てのデータをクリア（デバッグ用）
 */
export const clearAllDebts = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(DEBTS_STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing debts:', error);
    throw error;
  }
};
