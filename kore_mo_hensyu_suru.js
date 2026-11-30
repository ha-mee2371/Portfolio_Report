/* =========================================================
   📄 記事追加の手順書
   =========================================================
   1. 下の「▼ 追加用テンプレート」をコピーする
   2. 「articles」配列の先頭（または末尾）に貼り付ける
   3. 各項目を自分の記事に合わせて書き換える
   ========================================================= */

/* =========================================================
   📄 追加用テンプレート
   =========================================================
  {
    category: "C#", // "C#", "FE", "IP", "Other" など
    title: "タイトル",
    desc: "内容について・要約",
    tags: ["文法", "基礎"],
    url: "https://ha-mee2371.github.io/Portfolio_Report/notes/sample.html"
  },
*/

const articles = [
  {
    category: "IP", 
    title: "過去問1週目まとめ",
    desc: "過去問を解いて不正解だった用語とその類似する用語をまとめたもの。",
    tags: ["用語集"],
    url: "https://ha-mee2371.github.io/Portfolio_Report/notes/ITP_Kakomon1.html"
  },
  {
    category: "IP", 
    title: "テクノロジー用語集",
    desc: "2026年度のシラバスまで対応してるはず。AI生成＆間違った問題しか見直してないから精度不明。",
    tags: ["用語集"],
    url: "https://ha-mee2371.github.io/Portfolio_Report/notes/ITP_Technology.html"
  },
  {
    category: "IP", 
    title: "マネジメント用語集",
    desc: "2026年度のシラバスまで対応してるはず。AI生成＆間違った問題しか見直してないから精度不明。",
    tags: ["用語集"],
    url: "https://ha-mee2371.github.io/Portfolio_Report/notes/ITP_Management.html"
  },
  {
    category: "IP",
    title: "ストラテジ用語集",
    desc: "2026年度のシラバスまで対応してるはず。AI生成＆間違った問題しか見直してないから精度不明。",
    tags: ["用語集"],
    url: "https://ha-mee2371.github.io/Portfolio_Report/notes/ITP_Strategy.html"
  },
  {
    category: "Other",
    title: "【自作PWA】自分専用の自己管理アプリを作った話",
    desc: "自分専用のPWAを制作した日記です。",
    tags: ["PWA", "自己管理"],
    url: "https://ha-mee2371.github.io/Portfolio_Report/notes/DashBoard.html"
  },
  {
    category: "Other",
    title: "iPadからPCをRDPで操作しようとした話",
    desc: "タイトルのまんま。日記だよ。",
    tags: ["Wi-Fi", "RDP（リモートデスクトップ）", "ポート"],
    url: "https://ha-mee2371.github.io/Portfolio_Report/notes/RDP.html"
  }
];