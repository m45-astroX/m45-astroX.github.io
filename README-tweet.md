# ツイートの追加方法

1. `tweet/` に `hogehoge.md` をUTF-8で作成します（ファイル名は自由）。
2. 冒頭にタイトル・投稿日を記載し、本文をMarkdownで書きます。

```markdown
---
title: 新しいツイート
date: 2026-12-18
---

ここに本文を書きます。

**太字**、箇条書き、リンク、画像などが使えます。
```

3. 初回だけ `python -m pip install -r requirements-tweet.txt` を実行します。
4. サイトのルートで `python build_tweets.py` を実行します。
5. `git add .`、コミット、push で公開します。

生成されるもの：`tweet.html`（一覧）、`tweet/hogehoge.html`（記事）、`sitemap.xml`（記事URL追加）。日付順に自動整列し、一覧には本文の冒頭最大3行だけを表示します。公開サイトではJavaScriptによるMarkdown変換は不要です。画像の相対パスは個別記事のある `tweet/` を基準にしてください（例: `../images/example.webp`）。記事を削除する場合は対応する `.md` と `.html` の両方を削除してから再生成します。生成済みHTMLは直接編集せず、Markdownを編集してください。
