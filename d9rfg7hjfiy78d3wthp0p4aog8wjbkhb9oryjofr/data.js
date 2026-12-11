// 3案で共通に使う中身。出どころはすべて現行サイト https://sato-masataka.net/ とブログのRSS（2026-12-11 取得）。
// 文言は現行サイトの言い回しを短くしたもの。数字・年・賞の名前は現行サイトのまま。
window.SATO = {
  blogFeedUrl: "/wp/feed/", // 本番を同じドメインに置けば、ここから最新記事を読み込む（モックでは下の控えを表示）
  blog: [
    { date: "2026-12-05", title: "公共施設再編を、住民自治の拡充と地域の未来をつくる契機に～一般質問報告その2", url: "https://sato-masataka.net/wp/%e5%85%ac%e5%85%b1%e6%96%bd%e8%a8%ad%e5%86%8d%e7%b7%a8%e3%82%92%e3%80%81%e4%bd%8f%e6%b0%91%e8%87%aa%e6%b2%bb%e3%81%ae%e6%8b%a1%e5%85%85%e3%81%a8%e5%9c%b0%e5%9f%9f%e3%81%ae%e6%9c%aa%e6%9d%a5%e3%82%92/" },
    { date: "2026-12-04", title: "誰もが自分の意思を伝え、理解し合えるまちへ―手話言語条例の制定を新たな出発点に", url: "https://sato-masataka.net/wp/%e8%aa%b0%e3%82%82%e3%81%8c%e8%87%aa%e5%88%86%e3%81%ae%e6%84%8f%e6%80%9d%e3%82%92%e4%bc%9d%e3%81%88%e3%80%81%e7%90%86%e8%a7%a3%e3%81%97%e5%90%88%e3%81%88%e3%82%8b%e3%81%be%e3%81%a1%e3%81%b8%e2%80%95/" },
    { date: "2026-11-28", title: "明後日から12月定例議会～スポセン指定管理者指定など", url: "https://sato-masataka.net/wp/%e6%98%8e%e5%be%8c%e6%97%a5%e3%81%8b%e3%82%8912%e6%9c%88%e5%ae%9a%e4%be%8b%e8%ad%b0%e4%bc%9a%ef%bd%9e%e3%82%b9%e3%83%9d%e3%82%bb%e3%83%b3%e6%8c%87%e5%ae%9a%e7%ae%a1%e7%90%86%e8%80%85%e6%8c%87%e5%ae%9a/" },
    { date: "2026-11-26", title: "柳泉園組合への加盟と拠出を可決～臨時議会の報告", url: "https://sato-masataka.net/wp/%e6%9f%b3%e6%b3%89%e5%9c%92%e7%b5%84%e5%90%88%e3%81%b8%e3%81%ae%e5%8a%a0%e7%9b%9f%e3%81%a8%e6%8b%a0%e5%87%ba%e3%82%92%e5%8f%af%e6%b1%ba%ef%bd%9e%e8%87%a8%e6%99%82%e8%ad%b0%e4%bc%9a%e3%81%ae%e5%a0%b1/" }
  ],
  sns: {
    blog: "https://sato-masataka.net/wp/",
    x: "https://twitter.com/sato_masataka",
    xHandle: "@sato_masataka",
    facebook: "https://www.facebook.com/satomasataka0627"
  },
  reports: [
    { no: 115, date: "2026-10-19", topics: ["「賢く縮む」時代へ 萩山小学校の建替え・複合化から考える", "9月議会の一般質問報告", "請願・陳情は市民からの政策提案"] },
    { no: 114, date: "2026-07-12", topics: ["6月議会閉会 東村山を、もっとみんなのまちへ", "高齢者見守り事業を求める陳情2件を採択", "9月定例議会は8月31日から"] },
    { no: 113, date: "2026-04-25", topics: ["なぜ否決？ そしてどうなる？ 萩山小学校等の複合施設化契約議案", "3月議会の一般質問報告", "あとがき：市長と議会はアクセルとブレーキであるべき"] }
  ],
  promises: [
    { en: "Independent", title: "政党や団体の支援を受けない", body: "政党や特定の団体からの支持・支援は一切受けない約束を貫き、現場に足を運び、目の前の人の声を聴いて、共に考えます。" },
    { en: "Meeting", title: "まさたかミーティングを必ず開く", body: "だれでも参加できる「朝まさたか／午後まさたか／夜まさたか」を、議会の前と後に、会場とオンラインで開いています。" },
    { en: "Network", title: "外に学んで、内に活かす", body: "北海道から沖縄まで、全国の議会・自治体の仲間との学び合いで得たつながりを、東村山の力に換えています。" }
  ],
  works: [
    { title: "オープンな市政を！", body: "東村山駅西口再開発で住民投票を呼びかけ、18,000余の署名を添えた条例案を提出。1票差で否決されたものの、直後に「公開と参加」を掲げた新市長が誕生しました。", tag: "情報公開" },
    { title: "障がい当事者とともに", body: "秋津駅と新秋津駅の間に、凸凹のある特殊な白線を当事者と4年余りかけて実現。マニフェスト大賞2016「最優秀政策提言賞」。", tag: "福祉" },
    { title: "議会改革をリード！", body: "3か月ごとの議会報告会など、開かれた議会づくりを主導。全国議会改革度調査で2012年の479位から、2015年には32位へ。", tag: "議会改革" },
    { title: "子どもの声から政策提案", body: "中学3年生からの相談をきっかけに、約15年続いた2学期制を3学期制へ戻すよう提起。2017年4月から実現しています。", tag: "子ども" },
    { title: "安心できる子育て", body: "保育所や学童クラブの待機児解消策を提案し、市が責任をもって保育の質を高めるよう提起を続けています。", tag: "子育て" },
    { title: "市民の宝・水と緑を守る", body: "北山公園や八国山の生物多様性の保全を提案・実現。「かいぼり」や「北川クリーンアップ」にも参加しています。", tag: "環境" }
  ],
  supporters: [
    { head: "政策型政治の実現を目指す同志です。", name: "北川 正恭", role: "早稲田大学マニフェスト研究所顧問" },
    { head: "完全無所属だからこそできる仕事", name: "白井 とおる", role: "小金井市長" },
    { head: "「こどもまんなか」の市政に向けて", name: "小河 光治", role: "子どもの貧困対策センター「あすのば」代表理事" },
    { head: "みなさんで佐藤まさたかを使いまくりましょう！", name: "林 晴信", role: "兵庫県西脇市議会議長" }
  ]
};

// 本番で同じドメインに置いたとき、ブログの最新記事をRSSから読み込む。読めなければ上の控えのまま。
window.loadBlog = async function (render) {
  render(window.SATO.blog);
  if (!/sato-masataka\.net$/.test(location.hostname)) return;
  try {
    const xml = new DOMParser().parseFromString(await (await fetch(window.SATO.blogFeedUrl)).text(), "text/xml");
    const items = [...xml.querySelectorAll("item")].slice(0, 4).map(i => ({
      title: i.querySelector("title").textContent,
      url: i.querySelector("link").textContent,
      date: new Date(i.querySelector("pubDate").textContent).toISOString().slice(0, 10)
    }));
    if (items.length) render(items);
  } catch (e) { /* 控えのまま */ }
};
window.fmtDate = d => d.replace(/-/g, ".");
