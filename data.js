/* =====================================================
   料金データ(価格改定時はこのファイルだけ編集すればOK)
   単価は USD / 1,000,000 トークン(標準レート)
   index.html から <script src="data.js"> で読み込まれる
   ===================================================== */
const PRICING_DATA = {
  "last_updated": "2026-12-22",
  "providers": [
    {
      "id": "anthropic", "name": "Anthropic",
      "pricing_url": "https://claude.com/pricing",
      "models": [
        { "id": "claude-fable-5-2", "name": "Claude Fable 5.2", "input_per_mtok": 8.0, "output_per_mtok": 40.0, "context_window": 1000000, "notes": "5.1から20%値下げ・最大30%高速。Fastモードは2倍料金", "deprecated": false },
        { "id": "claude-fable-5-1", "name": "Claude Fable 5.1", "input_per_mtok": 10.0, "output_per_mtok": 50.0, "context_window": 1000000, "notes": "Fable 5後継。長時間エージェント向け", "deprecated": false },
        { "id": "claude-fable-5", "name": "Claude Fable 5", "input_per_mtok": 10.0, "output_per_mtok": 50.0, "context_window": 1000000, "notes": "", "deprecated": false },
        { "id": "claude-opus-5-6", "name": "Claude Opus 5.6", "input_per_mtok": 4.0, "output_per_mtok": 20.0, "context_window": 1000000, "notes": "Opus 5.5後継・同額。Fastモードは2倍料金(Google Cloud先行)", "deprecated": false },
        { "id": "claude-opus-5-5", "name": "Claude Opus 5.5", "input_per_mtok": 4.0, "output_per_mtok": 20.0, "context_window": 1000000, "notes": "Opus 5より効率化。標準ワークロードで約40%コスト削減", "deprecated": false },
        { "id": "claude-opus-5", "name": "Claude Opus 5", "input_per_mtok": 5.0, "output_per_mtok": 25.0, "context_window": 1000000, "notes": "Fastモードは2倍料金($10/$50)。Effort制御に対応", "deprecated": false },
        { "id": "claude-opus-4-8", "name": "Claude Opus 4.8", "input_per_mtok": 5.0, "output_per_mtok": 25.0, "context_window": 1000000, "notes": "Fastモードは2倍料金", "deprecated": false },
        { "id": "claude-opus-4-7", "name": "Claude Opus 4.7", "input_per_mtok": 5.0, "output_per_mtok": 25.0, "context_window": 1000000, "notes": "旧世代Opus。新トークナイザーで実質コスト増（約30%）", "deprecated": false },
        { "id": "claude-opus-4-6", "name": "Claude Opus 4.6", "input_per_mtok": 5.0, "output_per_mtok": 25.0, "context_window": 1000000, "notes": "旧世代Opus", "deprecated": false },
        { "id": "claude-sonnet-5-6", "name": "Claude Sonnet 5.6", "input_per_mtok": 2.0, "output_per_mtok": 10.0, "context_window": 1000000, "notes": "Sonnet 5.5後継・同額。日常コーディング・知識ワーク向け", "deprecated": false },
        { "id": "claude-sonnet-5-5", "name": "Claude Sonnet 5.5", "input_per_mtok": 2.0, "output_per_mtok": 10.0, "context_window": 1000000, "notes": "Sonnet 5より30%高速。Adaptive thinking搭載", "deprecated": false },
        { "id": "claude-sonnet-5", "name": "Claude Sonnet 5", "input_per_mtok": 2.0, "output_per_mtok": 10.0, "context_window": 1000000, "notes": "", "deprecated": false },
        { "id": "claude-sonnet-4-6", "name": "Claude Sonnet 4.6", "input_per_mtok": 3.0, "output_per_mtok": 15.0, "context_window": 1000000, "notes": "", "deprecated": false },
        { "id": "claude-haiku-5-5", "name": "Claude Haiku 5.5", "input_per_mtok": 0.10, "output_per_mtok": 0.50, "context_window": 1000000, "notes": "100K超は $0.50/$2.50。Effort制御対応", "deprecated": false },
        { "id": "claude-haiku-4-5", "name": "Claude Haiku 4.5", "input_per_mtok": 1.0, "output_per_mtok": 5.0, "context_window": 200000, "notes": "", "deprecated": false }
      ]
    },
    {
      "id": "openai", "name": "OpenAI",
      "pricing_url": "https://developers.openai.com/api/docs/pricing",
      "models": [
        { "id": "gpt-6.3-astra", "name": "GPT-6.3 Astra", "input_per_mtok": 8.0, "output_per_mtok": 40.0, "context_window": 1050000, "notes": "最上位モデル。6.2 Astraと同額。272K超は$16/$60。キャッシュ入力$0.40。Fast mode: 2倍", "deprecated": false },
        { "id": "gpt-6.2-astra", "name": "GPT-6.2 Astra", "input_per_mtok": 8.0, "output_per_mtok": 40.0, "context_window": 1050000, "notes": "6 Astraから20%値下げ。キャッシュ入力$0.40。Fast mode: 2倍", "deprecated": false },
        { "id": "gpt-6.2-sol", "name": "GPT-6.2 Sol", "input_per_mtok": 2.0, "output_per_mtok": 10.0, "context_window": 1050000, "notes": "キャッシュ入力$0.10。Fast mode: 2倍", "deprecated": false },
        { "id": "gpt-6-astra", "name": "GPT-6 Astra", "input_per_mtok": 10.0, "output_per_mtok": 50.0, "context_window": 1050000, "notes": "キャッシュ入力$1.00。Fast mode: 2倍", "deprecated": false },
        { "id": "gpt-6.1-sol", "name": "GPT-6.1 Sol", "input_per_mtok": 2.0, "output_per_mtok": 10.0, "context_window": 1050000, "notes": "キャッシュ入力$0.10。Fast mode: 2倍", "deprecated": false },
        { "id": "gpt-6.1-terra", "name": "GPT-6.1 Terra", "input_per_mtok": 1.0, "output_per_mtok": 5.0, "context_window": 1050000, "notes": "バランス型ティア。キャッシュ入力$0.05。Fast mode: 2倍", "deprecated": false },
        { "id": "gpt-6-sol", "name": "GPT-6 Sol", "input_per_mtok": 2.0, "output_per_mtok": 10.0, "context_window": 1050000, "notes": "272K超は$4/$15。キャッシュ入力$0.20。Fast mode: 2倍", "deprecated": false },
        { "id": "gpt-6-luna", "name": "GPT-6 Luna", "input_per_mtok": 0.10, "output_per_mtok": 0.50, "context_window": 1050000, "notes": "軽量ティア。キャッシュ入力$0.01", "deprecated": false },
        { "id": "gpt-5.6-sol", "name": "GPT-5.6 Sol", "input_per_mtok": 5.0, "output_per_mtok": 30.0, "context_window": 1050000, "notes": "272K超は$10/$45。キャッシュ入力$0.50。Fast mode: 2倍", "deprecated": false },
        { "id": "gpt-5.6-terra", "name": "GPT-5.6 Terra", "input_per_mtok": 2.0, "output_per_mtok": 12.0, "context_window": 1050000, "notes": "272K超は$4/$18。キャッシュ入力$0.20。Fast mode: 2倍", "deprecated": false },
        { "id": "gpt-5.6-luna", "name": "GPT-5.6 Luna", "input_per_mtok": 0.20, "output_per_mtok": 1.20, "context_window": 1050000, "notes": "272K超は$0.40/$1.80。キャッシュ入力$0.02。Fast mode: 2倍", "deprecated": false },
        { "id": "gpt-5.5", "name": "GPT-5.5", "input_per_mtok": 5.0, "output_per_mtok": 30.0, "context_window": 1050000, "notes": "272K超は$10/$45。キャッシュ入力$0.50。Fast mode: 2.5倍", "deprecated": false },
        { "id": "gpt-5.5-pro", "name": "GPT-5.5 Pro", "input_per_mtok": 30.0, "output_per_mtok": 180.0, "context_window": 1050000, "notes": "Responses API専用。272K超は$60/$270", "deprecated": false },
        { "id": "gpt-5.4", "name": "GPT-5.4", "input_per_mtok": 2.5, "output_per_mtok": 15.0, "context_window": 1050000, "notes": "272K超は$5/$22.50。キャッシュ入力$0.25。Fast mode: 2倍", "deprecated": false },
        { "id": "gpt-5.4-pro", "name": "GPT-5.4 Pro", "input_per_mtok": 30.0, "output_per_mtok": 180.0, "context_window": 1050000, "notes": "Responses API専用。272K超は$60/$270", "deprecated": false },
        { "id": "gpt-5.4-mini", "name": "GPT-5.4 mini", "input_per_mtok": 0.75, "output_per_mtok": 4.50, "context_window": 400000, "notes": "キャッシュ入力$0.075。Fast mode: 2倍", "deprecated": false },
        { "id": "gpt-5.4-nano", "name": "GPT-5.4 nano", "input_per_mtok": 0.20, "output_per_mtok": 1.25, "context_window": 400000, "notes": "2027/4/1廃止予定（公式非推奨）。推奨後継はGPT-6 Luna", "deprecated": true },
        { "id": "gpt-5.2", "name": "GPT-5.2", "input_per_mtok": 1.75, "output_per_mtok": 14.0, "context_window": 400000, "notes": "キャッシュ入力$0.175。Fast mode: 2倍", "deprecated": false },
        { "id": "gpt-5.2-pro", "name": "GPT-5.2 Pro", "input_per_mtok": 21.0, "output_per_mtok": 168.0, "context_window": 400000, "notes": "Responses API専用", "deprecated": false }
      ]
    },
    {
      "id": "google", "name": "Google",
      "pricing_url": "https://aistudio.google.com/docs/pricing",
      "models": [
        { "id": "gemini-4-carbon", "name": "Gemini 4 Carbon", "input_per_mtok": 4.0, "output_per_mtok": 20.0, "context_window": 1000000, "notes": "最上位の推論モデル。キャッシュ入力$0.20。無料枠なし", "deprecated": false },
        { "id": "gemini-4-neon", "name": "Gemini 4 Neon", "input_per_mtok": 3.0, "output_per_mtok": 15.0, "context_window": 1000000, "notes": "Gemini 4の標準ティア。キャッシュ入力$0.15。無料枠なし", "deprecated": false },
        { "id": "gemini-4-argon", "name": "Gemini 4 Argon", "input_per_mtok": 4.0, "output_per_mtok": 20.0, "context_window": 1000000, "notes": "2026/12/15 廃止。リクエストはGemini 4 Carbonへ自動転送", "deprecated": true },
        { "id": "gemini-helium", "name": "Gemini Helium", "input_per_mtok": 1.5, "output_per_mtok": 7.5, "context_window": 1000000, "notes": "Hydrogen後継の高効率モデル。キャッシュ入力$0.075（暗黙のみ）。無料枠あり", "deprecated": false },
        { "id": "gemini-4-hydrogen", "name": "Gemini 4 Hydrogen", "input_per_mtok": 1.5, "output_per_mtok": 7.5, "context_window": 1000000, "notes": "Gemini 4の軽量ティア。キャッシュ入力$0.075。無料枠あり", "deprecated": false },
        { "id": "gemini-3.1-pro", "name": "Gemini 3.1 Pro", "input_per_mtok": 2.0, "output_per_mtok": 12.0, "context_window": 2000000, "notes": "200K超は $4/$18 に上昇", "deprecated": false },
        { "id": "gemini-3.8-flash", "name": "Gemini 3.8 Flash", "input_per_mtok": 0.75, "output_per_mtok": 3.75, "context_window": 1000000, "notes": "2026/12/31まで導入価格。以降 $1.50/$7.50", "deprecated": false },
        { "id": "gemini-3.7-flash", "name": "Gemini 3.7 Flash", "input_per_mtok": 0.75, "output_per_mtok": 3.75, "context_window": 1000000, "notes": "2026/12/31まで導入価格。以降 $1.50/$7.50。3.8 Flashへ自動ルーティング", "deprecated": true },
        { "id": "gemini-3.6-flash", "name": "Gemini 3.6 Flash", "input_per_mtok": 0.75, "output_per_mtok": 3.75, "context_window": 1000000, "notes": "2026/12/31まで導入価格。以降 $1.50/$7.50", "deprecated": false },
        { "id": "gemini-3.5-flash", "name": "Gemini 3.5 Flash", "input_per_mtok": 1.5, "output_per_mtok": 9.0, "context_window": 1000000, "notes": "公式料金ページから削除済み", "deprecated": true },
        { "id": "gemini-3.5-flash-lite", "name": "Gemini 3.5 Flash-Lite", "input_per_mtok": 0.30, "output_per_mtok": 2.50, "context_window": 1000000, "notes": "キャッシュ入力$0.03", "deprecated": false },
        { "id": "gemini-3-flash", "name": "Gemini 3 Flash", "input_per_mtok": 0.50, "output_per_mtok": 3.0, "context_window": 1000000, "notes": "", "deprecated": false },
        { "id": "gemini-3.1-flash-lite", "name": "Gemini 3.1 Flash-Lite", "input_per_mtok": 0.25, "output_per_mtok": 1.50, "context_window": 1000000, "notes": "", "deprecated": false },
        { "id": "gemini-2.5-pro", "name": "Gemini 2.5 Pro", "input_per_mtok": 1.25, "output_per_mtok": 10.0, "context_window": 1000000, "notes": "2026/12/1 廃止。リクエストは3.8 Flashへ自動転送され、3.8 Flash料金で課金", "deprecated": true },
        { "id": "gemini-2.5-flash-lite", "name": "Gemini 2.5 Flash-Lite", "input_per_mtok": 0.10, "output_per_mtok": 0.40, "context_window": 1000000, "notes": "2026/10/16 廃止予定だった（公式表には残存）", "deprecated": true }
      ]
    },
    {
      "id": "xai", "name": "xAI",
      "pricing_url": "https://x.ai/api",
      "models": [
        { "id": "grok-4.7", "name": "Grok 4.7", "input_per_mtok": 2.0, "output_per_mtok": 6.0, "context_window": 500000, "notes": "コーディング・知識ワーク特化。200K超は別レート", "deprecated": false },
        { "id": "grok-4.6", "name": "Grok 4.6", "input_per_mtok": 2.0, "output_per_mtok": 6.0, "context_window": 500000, "notes": "エージェント・インタラクティブ特化", "deprecated": false },
        { "id": "grok-4.5", "name": "Grok 4.5", "input_per_mtok": 2.0, "output_per_mtok": 6.0, "context_window": 500000, "notes": "キャッシュ入力$0.5/M。200K超は別レート(要確認)", "deprecated": false },
        { "id": "grok-4.3", "name": "Grok 4.3", "input_per_mtok": 1.25, "output_per_mtok": 2.50, "context_window": null, "notes": "コンテキスト長は要公式確認", "deprecated": false },
        { "id": "grok-4.1-fast", "name": "Grok 4.1 Fast", "input_per_mtok": 0.20, "output_per_mtok": 0.50, "context_window": 2000000, "notes": "", "deprecated": false }
      ]
    },
    {
      "id": "meta", "name": "Meta",
      "pricing_url": "https://dev.meta.ai/docs/pricing-rate-limits",
      "models": [
        { "id": "muse-wonder-1.0", "name": "Muse Wonder 1.0", "input_per_mtok": 4.0, "output_per_mtok": 20.0, "context_window": 1000000, "notes": "最上位の推論・エージェントモデル。キャッシュ入力$0.20", "deprecated": false },
        { "id": "muse-spark-1.3", "name": "Muse Spark 1.3", "input_per_mtok": 1.25, "output_per_mtok": 4.25, "context_window": 1000000, "notes": "1.2/1.1と同額。キャッシュ入力$0.15", "deprecated": false },
        { "id": "muse-ember-1.1", "name": "Muse Ember 1.1", "input_per_mtok": 0.07, "output_per_mtok": 0.35, "context_window": 1000000, "notes": "キャッシュ入力$0.002。長文割増なし", "deprecated": false }
      ]
    }
  ]
};
