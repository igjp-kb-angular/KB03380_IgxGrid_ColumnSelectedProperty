# IgxGrid selectedプロパティで列を選択する。

IgxGrid の列を、`selected` プロパティを使ってコードから選択するサンプルです。
列選択を有効にした IgxGrid で、`IgxColumnComponent` の `selected` に `true` を設定すると、その列が選択状態になり、`false` を設定すると非選択状態になります。
このサンプルでは、画面の表示後に 3 番目の列 (ContactName) を選択状態にしています。

詳しい解説は、KB 記事「[IgxGrid selectedプロパティで列を選択する。](https://kb.jp.infragistics.com/?p=3380)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `ngAfterViewInit` で、`columns[2].selected = true` を設定しています。
- [src/app/home/home.html](src/app/home/home.html): `columnSelection` に `multiple` を指定して列選択を有効にした IgxGrid を配置しています。
- [src/app/home/customers.ts](src/app/home/customers.ts): グリッドに表示するデータです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```
