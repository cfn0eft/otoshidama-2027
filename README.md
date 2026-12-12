# 新春 お年玉くじ 2027

[公開アプリ](https://cfn0eft.github.io/otoshidama-2027/)

既存の赤・金の画面、p5.js 1.11.11のルーレット、参加者選択、基本額と追加額、マスを消す／残す方式、抽選履歴、配布チェック、管理PINを引き継ぎ、Firebase AuthenticationとCloud Firestoreで端末間の同期に対応しました。

## 利用方法

1. 指定されたIDとパスワードでログインします。利用者によるアカウント作成はFirebase側で禁止しています。
2. 旧版を使った同じブラウザー・同じ公開URLで「この端末のデータを移行する」を押します。旧データがなければ「抽選会を作成する」を押します。
3. 別の端末では**同じIDでログイン**します。参加者、抽選結果、履歴、配布状況が同期されます。利用可能なアカウントは管理側で作成した1件のみです。
4. 管理画面のPINは既存どおり `2027` です。PINは端末を参加者に渡す際の簡易ロックで、クラウドの認証はFirebase Authenticationが担当します。
5. 「管理」内の「バックアップ」でJSONを保存できます。「旧データを保存」では変更していない元のlocalStorageを保存できます。「最新を読み直す」「ログアウト」も管理内にまとめています。

ネット接続が必要です。オフライン中は抽選・設定・配布更新を行いません。保存結果が不明な場合は再接続して履歴を確認してください。演出中に閉じても確定済みの結果は履歴から確認できます。リセットは同期中の全端末に反映されます。

## localStorageの移行

対象キーは `otoshidama-2027-state-v3`、形式は旧版と同じ `version:1` です。参加者、賞、抽選方式、参加者IDを含む結果と元の抽選時刻、配布状況を検証して移行します。元データは削除・上書きしません。

クラウドに完了済みの抽選会がある場合は、端末の古いデータで上書きしません。移行が中断された場合は同じ元データまたはJSONを読み込むと、確定済みの参加者IDを飛ばして再開します。移行完了までは抽選を禁止します。異なるデータを混ぜて移行することはできません。

localStorageはブラウザー・オリジンごとに異なります。別ドメインや別ブラウザーのデータは自動取得できません。初回移行画面で元データのJSONを読み込んでください。バックアップには参加者名と金額が含まれるため、公開リポジトリに保存しないでください。

## Firebase構成とデータ保護

- プロジェクト: `otoshidama-2027-991b2`（既存プロジェクト）
- Firestore: `(default)` / Standard / `asia-northeast2`（大阪）
- Authentication: ID入力方式。Firebase内部はパスワード認証と管理側で付与した `lotteryOperator` カスタムクレームを使用。
- 課金: Spark、請求先連携なし。Cloud Functions、Cloud Run、Storage、App Hostingは使用しません。
- 配信: GitHub Pagesの既存 `main` ブランチのルート。Firebase Hostingには配信しません。

`users/{uid}/state/current` に本人の抽選会を保存し、`onSnapshot`で1文書を購読します。結果は参加者番号をキーに保持します。抽選・配布・設定・リセットは `runTransaction` で最新データを読んで更新します。同じ参加者への同時要求は既存結果を返し、別の参加者の同時抽選では残数を再計算します。トランザクションの再試行中に演出や外部処理は実行しません。設定変更・リセットにはリビジョン一致を要求し、古い画面から最近の結果を消させません。

Firestore Rulesでも所有UID、スキーマ、型、長さ、金額・人数上限、不変フィールド、状態遷移を検証します。結果の変更・削除と重複追加を禁止し、賞別集計を1件の結果追加と同時に更新させることで残数と整合させます。認証なし・別ユーザーのアクセス、コレクション一覧、任意パスへの書き込みは拒否します。

設定作成・変更時は、`users/{uid}/validation/{roundId}/groups/{0..5}` に時刻だけの検証記録を同一トランザクションで作成します。各記録のルールが5人ずつを検証し、親文書は6記録の存在とサーバー時刻を `getAfter` で検証します。Firestoreの1,000検証式上限を超えず、全30人の内容を検証するための構成です。記録の単独作成・再利用・変更・読み出しは許可しません。

移行は `phase:migrating` のロック下で1結果ずつ原子的に保存し、全件数が一致した時だけ `phase:ready` にします。履歴を既存の順序・元時刻で復元するため、移行時の時刻は過去を許容します。通常抽選にはサーバー時刻を要求します。

Firebase Web設定の `apiKey` / `projectId` / `appId` は公開用の識別子です。[Firebase公式説明](https://firebase.google.com/docs/projects/api-keys)のとおり、アクセス権はAuthenticationとSecurity Rulesで保護します。サービスアカウントJSON、秘密鍵、アクセストークン、実利用者のログイン情報はリポジトリ・配信用ファイルに含めません。管理SDKはブラウザー配信に含めません。バックエンド管理資格情報やGitHub Secretsを追加せずに配信できます。

認証情報の正解値・照合用ハッシュ・有効なID一覧はHTML、JavaScript、テスト、ビルド設定へ埋め込みません。IDは共通規則でFirebase内部の識別子へ変換し、入力されたパスワードは実行時にSHA-256の文字列へ変換してFirebaseへ送信します。4文字の入力にも対応するための形式変換であり、短いパスワードそのものの推測耐性を高めるものではありません。パスワード入力欄は送信後に空にします。

サーバー側の「作成（登録）を許可する」はOFFです。登録ボタンを消すだけでなく、Firebaseの登録APIも `auth/admin-restricted-operation` で拒否することを確認しています。サーバーから `lotteryOperator:true` を付与されたユーザーだけをアプリとFirestore Rulesの両方で許可します。利用者はこのクレームを自分に付与できません。ログイン情報を変更するときは管理者がFirebase側で作業し、公開コードには追記しません。

抽選乱数は従来どおりブラウザーの `crypto.getRandomValues` を使います。アカウント所有者を信頼する運用です。所有者による開発者ツール操作まで防ぐ第三者向けの公証抽選ではありません。

ルーレットのマスは表示時にシャッフルします。賞ごとのマス数と当選確率は変えず、回転開始時には表示順を固定して、Firestoreで確定した賞と一致するマスへ止めます。他の端末の抽選で残数が変わった場合は、確定時点の残数に合わせて並びを作り直します。

ルールはエミュレーター試験と本番コンパイル検証を行った試作版です。広い範囲へ共有する前には、用途に合わせた追加レビューが必要です。

[Sparkの公式無料枠](https://firebase.google.com/pricing)は、Standard Firestoreで保存1 GiB、読み取り50,000件/日、書き込み20,000件/日などです。無料枠の上限に達した場合は利用が制限されます。アプリが自動でBlazeへ変更することはありません。

## 開発・検証

Node.js 24、Java 25推奨（この作業ではJava 21のエミュレーターでも検証）を使います。

```sh
npm ci
npm test
npm run test:integration
npm run build
node scripts/serve.mjs
```

ブラウザー試験はWindowsではインストール済みChrome、Linuxでは `npx playwright install --with-deps chromium` で導入したChromiumを使います。エミュレーター試験は `demo-otoshidama` に限定し、本番プロジェクトへ試験データを送信しません。手動試験は `http://127.0.0.1:4173/?emulator=1` を開きます。エミュレーターへの接続はlocalhost/127.0.0.1かつ `emulator=1` の両方を満たす場合だけです。

`src/` が編集対象です。`npm run build` は `dist/` とPages配信用のルート `app.js` / `p5.min.js` を生成します。コードを変えたらテストとビルド後、生成物もコミットしてください。`p5.min.js` は既存と同じ版を同梱し、実行時のCDN依存をなくしています。GitHub Actionsはモデル・ルール・ブラウザー試験と、配信ファイルの再生成一致、依存脆弱性を検査します。

ルールを変更する場合は `scripts/generate-rules.mjs` を編集して生成します。

```sh
node scripts/generate-rules.mjs
npx -y firebase-tools@latest deploy --only firestore:rules --dry-run --project otoshidama-2027-991b2
npx -y firebase-tools@latest deploy --only firestore --project otoshidama-2027-991b2
```

認証プロバイダ設定の再適用は `npx -y firebase-tools@latest deploy --only auth --project otoshidama-2027-991b2` です。新規登録禁止はFirebase ConsoleのAuthentication > 設定 > ユーザー アクションで維持してください。登録用のアカウントファイルは `.private/` に置く運用でGit対象外です。実アカウントのID・パスワード・照合値は記録やREADMEに記載しません。

`firebase-admin` はエミュレーターに試験アカウントを作る開発用依存だけに使用します。`tests/accounts.mjs` は接続先がローカルのAuth Emulatorでない場合、直ちに停止します。本番アカウントは公式CLIで作成し、サービスアカウント鍵は使用しません。
