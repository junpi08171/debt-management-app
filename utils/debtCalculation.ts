import { Debt, MonthlyPayment, PaymentSummary } from '../types/debt';

/**
 * 毎月の利息を計算
 * @param balance 現在の残高
 * @param annualRate 年利（%）
 * @returns 毎月の利息
 */
export const calculateMonthlyInterest = (
  balance: number,
  annualRate: number
): number => {
  return (balance * (annualRate / 100)) / 12;
};

/**
 * 毎月の元本返済額を計算
 * @param monthlyPayment 毎月の返済額
 * @param monthlyInterest 毎月の利息
 * @returns 毎月の元本返済額
 */
export const calculatePrincipalPayment = (
  monthlyPayment: number,
  monthlyInterest: number
): number => {
  return monthlyPayment - monthlyInterest;
};

/**
 * 借金の返済シミュレーションを実行
 * @param debt 借金情報
 * @returns 返済計画サマリー
 */
export const calculatePaymentSummary = (debt: Debt): PaymentSummary => {
  const monthlyPayments: MonthlyPayment[] = [];
  let currentBalance = debt.principal;
  let totalInterest = 0;
  let month = 1;
  const maxMonths = 1200; // 最大100年（無限ループ防止）

  while (currentBalance > 0 && month <= maxMonths) {
    // 毎月の利息を計算
    const interest = calculateMonthlyInterest(currentBalance, debt.annualRate);

    // 毎月の元本返済額を計算
    let principalPayment = calculatePrincipalPayment(
      debt.monthlyPayment,
      interest
    );

    // 最後の月の処理（残高が返済額より少ない場合）
    let actualPayment = debt.monthlyPayment;
    if (currentBalance <= debt.monthlyPayment) {
      actualPayment = currentBalance + interest;
      principalPayment = currentBalance;
      currentBalance = 0;
    } else {
      currentBalance -= principalPayment;
    }

    totalInterest += interest;

    monthlyPayments.push({
      month,
      balance: Math.max(0, currentBalance),
      interest: Math.round(interest * 100) / 100, // 小数点2桁に丸め
      principalPayment: Math.round(principalPayment * 100) / 100,
      totalPayment: Math.round(actualPayment * 100) / 100,
    });

    month++;
  }

  // 完済予定日を計算
  const completionDate = new Date();
  completionDate.setMonth(completionDate.getMonth() + monthlyPayments.length);

  return {
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalMonths: monthlyPayments.length,
    completionDate,
    monthlyPayments,
  };
};

/**
 * 入力値の検証
 * @param debt 借金情報
 * @returns エラーメッセージ（検証通過の場合はnull）
 */
export const validateDebt = (debt: Partial<Debt>): string | null => {
  if (!debt.name || debt.name.trim() === '') {
    return '借金名を入力してください';
  }

  if (debt.principal === undefined || debt.principal <= 0) {
    return '元本は正の数値で入力してください';
  }

  if (debt.annualRate === undefined || debt.annualRate < 0 || debt.annualRate > 100) {
    return '年利は0〜100の範囲で入力してください';
  }

  if (debt.monthlyPayment === undefined || debt.monthlyPayment <= 0) {
    return '毎月の返済額は正の数値で入力してください';
  }

  // 毎月の返済額が利息より大きいかチェック
  const monthlyInterest = calculateMonthlyInterest(
    debt.principal,
    debt.annualRate
  );

  if (debt.monthlyPayment <= monthlyInterest) {
    return `毎月の返済額は利息（${Math.round(monthlyInterest).toLocaleString()}円）より大きい金額を設定してください`;
  }

  return null;
};

/**
 * 数値を通貨形式にフォーマット
 * @param value 数値
 * @returns フォーマットされた文字列
 */
export const formatCurrency = (value: number): string => {
  return `¥${Math.round(value).toLocaleString()}`;
};

/**
 * 日付を文字列にフォーマット
 * @param date 日付
 * @returns フォーマットされた文字列（YYYY年MM月）
 */
export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  return `${year}年${month}月`;
};
