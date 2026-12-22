# HARUHIRO Portfolio

HARUHIRO のポートフォリオサイト（静的サイト）。

- 公開先: https://haruhiroportfolio.vercel.app/
- このリポジトリの `main` ブランチに push すると、Vercel に自動でデプロイされます
- トップページ本体は `shi-jing-potohuorio-museshi-zuo.html` で、`vercel.json` の rewrite で `/` に割り当てています
- ブログ一覧は `blog/index.html`、記事ページは `blog/post.html`（`/blog/<slug>/` で表示）。旧形式の `/blog/post.html?slug=<slug>` も、X等のクローラー向けメタデータを返すAPIへ rewrite します

## ブログの投稿方法（Markdown方式）

1. `posts/_template.md` をコピーして、`posts/<slug>.md` を作る
   - `<slug>` は英小文字・数字・ハイフン（例: `posts/quiet-camera-v2.md`）
   - 先頭の frontmatter（title / date / tags / description）を書き換える
   - 本文は Markdown（見出し・箇条書き・コードブロック・引用・リンク・画像に対応）
2. commit して `main` に push する → Vercel が自動デプロイし、`/blog/` とトップページの Blog セクションに反映される
   - `posts/index.json` は GitHub Actions（`.github/workflows/blog-index.yml`）が frontmatter から自動生成するので、手で編集しない
   - frontmatter の書き忘れ・日付ミス・slug の形式ミスがあると Actions が失敗して気づける

画像を使う場合は、リポジトリ内の任意のフォルダに画像を置き、本文に `![説明](/path/to/image.png)` と書いてください。


## アクセス解析・SEO

- Google Analytics 4（測定ID `G-8KXBLV3ZW4`）と Vercel Web Analytics を全ページに設置
- `sitemap.xml` / `feed.xml` は `api/sitemap.js` / `api/feed.js` が `posts/index.json` から動的生成（新記事で自動更新）
- `robots.txt` で sitemap の場所を通知
- ブログ画像は `assets/blog/` に実ファイルとして置き、本文から `/assets/blog/<name>.jpg` で参照する（base64埋め込みは2026-12-13に廃止）
