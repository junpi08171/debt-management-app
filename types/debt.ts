export interface Debt {
  id: string;
  name: string;
  principal: number; // 現在の元本（円）
  annualRate: number; // 年利（%）
  monthlyPayment: number; // 毎月の返済額（円）
  lender?: string; // 借入先（任意）
  memo?: string; // メモ（任意）
  startDate?: Date; // 開始日（任意）
  createdAt: Date;
  updatedAt: Date;
}

export interface MonthlyPayment {
  month: number; // 月番号（1から開始）
  balance: number; // その月の残高
  interest: number; // その月の利息支払額
  principalPayment: number; // その月の元本返済額
  totalPayment: number; // その月の総支払額
}

export interface PaymentSummary {
  totalInterest: number; // 総支払利息
  totalMonths: number; // 完済までの月数
  completionDate: Date; // 完済予定日
  monthlyPayments: MonthlyPayment[]; // 月別返済計画
}
