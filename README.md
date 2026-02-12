# 借金管理アプリ（Debt Management App）

複数の借金を一元管理し、返済計画を可視化するiOSアプリ

## 概要

このアプリは、複数の借金（クレジットカード、ローン等）を管理し、効率的な返済計画を立てるためのツールです。元本・年利・毎月の返済額を入力するだけで、支払利息や完済までの期間をグラフで可視化できます。

## 主な機能

- 複数の借金を登録・管理
- 返済シミュレーション（支払利息、完済期間の自動計算）
- グラフによる可視化
  - 元本残高の推移
  - 利息vs元本の内訳
- ローカルストレージでデータ保存

## 技術スタック

- React Native + Expo
- TypeScript
- AsyncStorage
- react-native-chart-kit

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm start

# iOSシミュレータで起動
npm run ios
```

## プロジェクト構造

```
debt-management-app/
├── app/                    # 画面コンポーネント
├── components/             # 再利用可能なコンポーネント
├── utils/                  # ユーティリティ関数
│   └── debtCalculation.ts  # 借金計算ロジック
├── types/                  # TypeScript型定義
├── REQUIREMENTS.md         # 要件定義書
└── README.md
```

## ドキュメント

- [要件定義書](./REQUIREMENTS.md)

## 開発状況

- [x] 要件定義
- [ ] プロジェクトセットアップ
- [ ] 借金計算ロジック実装
- [ ] UI実装
- [ ] グラフ可視化
- [ ] データ永続化

## ライセンス

MIT

## 作成者

odaji
