# Repository Guidelines

## プロジェクト構成

この Cloudflare Worker は RPC を通じて Slack 通知を送信します。`src/index.ts` で RPC メソッドを公開し、HTTP リクエストには `fetch()` が仕様どおり 404 を返します。エントリーポイントの処理は最小限にし、機能ごとに次のディレクトリに実装してください。

- `src/handlers/` で送信先のチャンネルを選択します。
- `src/utils/slack/` に Webhook への送信処理をまとめます。
- `src/utils/logger/` でログ出力と機密情報のマスキングを行います。

シークレットのバインディングは `cloudflare.config.ts` に宣言します。Webhook URL をソースコード、テストデータ、ログに残さないでください。ログ出力用のラッパーを変更する際も、URL のマスキングを維持してください。

## 開発コマンド

`package.json` が指定する Node.js の対応バージョン（例：24.11）を使い、`npm ci` でロックファイルに従って依存パッケージをインストールします。

| コマンド | 用途 |
| --- | --- |
| `npm run dev` | Cloudflare のローカル開発サーバーを起動 |
| `npm run build` | Worker をビルド |
| `npm run check` | Worker の型定義を再生成し、書式・リント・型をチェック |
| `npm run format` | Oxfmt でコードを整形 |
| `npm run lint` | Oxlint で型情報を使った静的解析を実行 |
| `npm test -- --run` | Vitest で全テストを 1 回実行 |

## コーディング規約と命名

TypeScript の厳格モードを使い、インデントはスペース 2 個、文字列はダブルクォート、文末はセミコロンで統一します。インポートのグループ分けと並べ替えは Oxfmt に任せます。`src/` 配下の参照には `@/` を使います。ファイルを直接指定する場合は `.ts` を付け、ディレクトリを指定する場合は `/index.ts` を省略します。

ハンドラーのディレクトリ名と実装ファイル名には kebab-case、公開関数名には camelCase を使います。たとえば、`send-any-channels/index.ts` では `./send-any-channels.ts` の `sendAnyChannels` を再エクスポートします。新しいハンドラーは `loggingHandler` でラップしてください。

## テスト方針

テストは `test/` 配下に `*.test.ts` という名前で作成し、`it` と `expect` を `vite-plus/test` からインポートします。Cloudflare の Vitest プラグインを使うと、`cloudflare:workers` からインポートした `exports` の `exports.default` 経由で Worker を呼び出せます。

Slack へのリクエストはモックし、送信成功、無効なシークレット名、Webhook のエラー応答をテストしてください。カバレッジの最低基準は設定されていません。

既存の `test/index.test.ts` は HTTP 200 と「Hello World!」を期待しており、HTTP 404 を返す現在の仕様と一致しません。テスト結果を報告する際は、この点を明記してください。

## コミットとプルリクエスト

最近のコミット履歴に合わせ、件名は「Slack 通知の送信失敗をテストする」のように、変更内容を日本語で簡潔に書いてください。プルリクエストには、影響を受ける RPC メソッド、バインディングの変更点、関連する Issue へのリンク、各種チェックとテストの結果を記載してください。
