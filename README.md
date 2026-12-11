# サウンドデザイン評価アンケート

Part 1（生成音3種類）とPart 2（元音源・再現音のペア）を評価する、静的Webアンケートです。

## ファイル

- `index.html`：画面構造
- `style.css`：デザイン
- `script.js`：音源・設問の設定、回答収集、Apps Scriptへの送信
- `Code.gs`：Google Apps Script。Google Sheetsへの保存処理
- `audio/`：音声ファイルを置くフォルダ

## 1. 音声ファイルを配置

以下のファイル名で音源を配置するか、`script.js`内の`CONFIG`のパスを書き換えてください。

### Part 1
- `audio/generation/sound_A.mp3`
- `audio/generation/sound_B.mp3`
- `audio/generation/sound_C.mp3`

### Part 2
初期状態では2ペアです。
- `audio/reconstruction/original_01.mp3`
- `audio/reconstruction/reconstructed_01.mp3`
- `audio/reconstruction/original_02.mp3`
- `audio/reconstruction/reconstructed_02.mp3`

ペア数を変更するには、`script.js`の`CONFIG.reconstruction`配列にオブジェクトを追加・削除します。各ペアには`id`、`label`、`originalSrc`、`reconstructedSrc`が必要です。

## 2. Google Sheetsを準備

1. Google Sheetsで新しいスプレッドシートを作成します。
2. シート名を`回答`にします。
3. 「拡張機能」→「Apps Script」を開きます。
4. `Code.gs`の内容を貼り付けて保存します。
5. 必要なら`setupSheet`を一度実行し、権限を承認します。

## 3. Apps Scriptをウェブアプリとしてデプロイ

1. Apps Script画面の「デプロイ」→「新しいデプロイ」
2. 種類は「ウェブアプリ」
3. 次のユーザーとして実行：自分
4. アクセスできるユーザー：実験の運用方針・組織の設定に合う範囲を選択
5. デプロイし、ウェブアプリURLをコピー
6. `script.js`の`CONFIG.appsScriptUrl`に貼り付ける

組織アカウントでは外部アクセスが制限される場合があります。公開範囲を必要以上に広げず、研究機関のルールを確認してください。

## 4. script.jsの設定

`CONFIG`の次の箇所を編集します。

- `appsScriptUrl`：Apps ScriptのウェブアプリURL
- `generation.prompt`：Part 1で表示するプロンプト
- `generation.sounds`：生成音A/B/Cの音源パスとID
- `reconstruction`：再現音のペア数・ラベル・音源パス

## 5. GitHub Pagesで公開

1. GitHubに新しい公開リポジトリを作成します。
2. `index.html`、`style.css`、`script.js`、`audio/`をアップロードします。
3. Settings → Pages → Deploy from a branchを選択します。
4. `main`ブランチ、`/(root)`を選択して保存します。
5. 発行されたURLを開いて動作確認します。

GitHub Pagesの公開リポジトリには個人情報、回答データ、APIキーを置かないでください。音源も公開される前提で配置してください。

## 6. 送信テスト

1. 公開ページでテスト参加者IDを入力します。
2. 同意チェックを入れます。
3. 全ての評価項目に回答します。
4. 回答を送信します。
5. Google Sheetsの「回答」シートに、評価項目ごとの行が追加されているか確認します。

重要：ブラウザ側は`fetch`の`no-cors`モードを使用しています。この方式ではブラウザからApps Scriptの応答内容を読み取れないため、画面の送信表示だけでは保存成功を断定できません。必ずGoogle Sheetsで保存結果を確認してください。実験開始前に複数回テストしてください。

## データ形式

回答は1評価項目につき1行で保存します。列は送信日時、参加者ID、パート、音源ID、音源ラベル、プロンプト、評価項目キー、評価項目、評価値、全体コメントです。

## 注意事項

- 参加者IDは匿名IDを使い、氏名・メールアドレスなどを入力させないでください。
- 研究倫理審査や所属機関のルールに従い、説明・同意取得とデータ管理を行ってください。
- 音源の音量、再生環境、再生時間などは実験条件としてできるだけ統一してください。
- Apps ScriptとGoogle Sheetsの無料枠・実行制限は変更される可能性があります。
- 本番実験の前に、PCとスマートフォン、対面・遠隔の両方でテストしてください。
