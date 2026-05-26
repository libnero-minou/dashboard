import { startAsManager, startAsStaff } from '@/app/actions'
import {
  LayoutDashboard,
  Newspaper,
  PenSquare,
  CheckSquare,
  BarChart2,
  AlertTriangle,
  FileText,
  Users,
  Truck,
  ArrowRight,
  Check,
  Eye,
  Tag,
  Play,
  Image,
} from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* ===== NAVBAR ===== */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
              <Truck size={16} className="text-white" />
            </div>
            <span className="font-bold text-slate-900 text-sm">ロジボード</span>
            <span className="hidden sm:inline text-xs text-slate-400 border border-slate-200 rounded px-1.5 py-0.5">
              デモ版
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-600">
            <a href="#features" className="hover:text-blue-600 transition-colors">機能一覧</a>
            <a href="#detail" className="hover:text-blue-600 transition-colors">機能詳細</a>
            <a href="#roles" className="hover:text-blue-600 transition-colors">ロール</a>
            <a href="#spec" className="hover:text-blue-600 transition-colors">仕様</a>
          </nav>
          <form action={startAsManager}>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              デモを試す <ArrowRight size={14} />
            </button>
          </form>
        </div>
      </header>

      {/* ===== HERO ===== */}
      <section className="pt-20 pb-28 px-6 bg-gradient-to-b from-blue-50/60 via-slate-50/20 to-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-100 rounded-full px-3 py-1.5 mb-6">
            <Truck size={12} />
            物流・運送業向け社内情報共有プラットフォーム
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
            物流現場の情報共有を、<br />
            <span className="text-blue-600">もっとスマートに。</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto mb-10">
            ロジボードは、緊急事故報告からお知らせ・研修動画まで、全社員に確実に届ける
            業務特化の社内掲示板です。
            <span className="font-medium text-slate-800">誰がいつ読んだか</span>をリアルタイムで把握できます。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <form action={startAsManager}>
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-200"
              >
                <span>👔</span>
                管理職として試す
                <ArrowRight size={15} />
              </button>
            </form>
            <form action={startAsStaff}>
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-slate-700 text-sm font-semibold rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors shadow-sm"
              >
                <span>👷</span>
                従業員として試す
              </button>
            </form>
          </div>
          <p className="mt-4 text-xs text-slate-400">
            ログイン不要・設定不要 — すぐにデモを体験できます
          </p>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="py-10 border-y border-slate-100 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '5', label: '画面・ページ' },
              { value: '2', label: 'ロール（管理職 / 従業員）' },
              { value: '4', label: 'カテゴリ分類' },
              { value: '2', label: '優先度レベル' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-extrabold text-blue-600">{stat.value}</div>
                <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES OVERVIEW ===== */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">主要機能</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              現場のニーズから設計した、過不足のない6つのコア機能
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <LayoutDashboard size={24} className="text-blue-600" />,
                bg: 'bg-blue-50',
                title: '管理職ダッシュボード',
                desc: '総投稿数・緊急投稿・平均既読率など4種のKPIと直近投稿の既読率を一目で確認。管理職専用の全社概況ページ。',
                badge: '管理職のみ',
                badgeColor: 'bg-blue-100 text-blue-700',
              },
              {
                icon: <Newspaper size={24} className="text-emerald-600" />,
                bg: 'bg-emerald-50',
                title: '掲示板一覧',
                desc: '全投稿をカード形式で一覧表示。カテゴリ・優先度フィルターで絞り込み可能。未読投稿には「NEW」バッジを自動表示。',
                badge: '全ロール',
                badgeColor: 'bg-emerald-100 text-emerald-700',
              },
              {
                icon: <PenSquare size={24} className="text-violet-600" />,
                bg: 'bg-violet-50',
                title: '投稿作成',
                desc: 'タイトル・カテゴリ・優先度・本文に加え、YouTube動画や画像URLを添付可能。投稿後は即時全社員の掲示板に反映。',
                badge: '管理職のみ',
                badgeColor: 'bg-violet-100 text-violet-700',
              },
              {
                icon: <Eye size={24} className="text-amber-600" />,
                bg: 'bg-amber-50',
                title: '投稿詳細',
                desc: '本文・添付メディアを表示。管理職には既読サマリー、従業員には「既読にする」ボタンを表示。緊急投稿は警告バナー付き。',
                badge: '全ロール',
                badgeColor: 'bg-amber-100 text-amber-700',
              },
              {
                icon: <CheckSquare size={24} className="text-red-600" />,
                bg: 'bg-red-50',
                title: '既読管理',
                desc: '投稿ごとの既読率をバーグラフで表示。行クリックで従業員別の既読・未読状況と既読日時を展開確認。',
                badge: '管理職のみ',
                badgeColor: 'bg-red-100 text-red-700',
              },
              {
                icon: <Users size={24} className="text-slate-600" />,
                bg: 'bg-slate-100',
                title: 'デュアルロール',
                desc: '管理職モードと従業員モードをヘッダーのトグルで切替。Cookie保存により次回アクセス時も設定を維持。',
                badge: '全ロール',
                badgeColor: 'bg-slate-200 text-slate-700',
              },
            ].map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className={`${f.bg} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                  {f.icon}
                </div>
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <h3 className="font-semibold text-slate-900">{f.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${f.badgeColor}`}>
                    {f.badge}
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DETAILED FEATURE SECTIONS ===== */}
      <section id="detail" className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto space-y-28">

          {/* --- Section 1: Dashboard --- */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-700 bg-blue-50 rounded-full px-3 py-1.5 mb-4">
                <LayoutDashboard size={12} />
                管理職ダッシュボード
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                全社の情報共有状況を<br />ひとつの画面で把握
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                KPIカードと投稿テーブルで、今どんな情報がどれだけ読まれているかを即座に確認できます。緊急投稿の見落としをゼロに。
              </p>
              <ul className="space-y-3">
                {[
                  '総投稿数をリアルタイム集計',
                  '今月の緊急投稿件数を強調表示',
                  '全投稿の平均既読率を自動算出',
                  '未読者がいる投稿数を即時把握',
                  '直近5件の投稿と個別既読率バー',
                  '新規投稿・掲示板へのクイックアクション',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check size={16} className="text-blue-600 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  { label: '総投稿数', value: '24', color: 'text-blue-600', bg: 'bg-blue-50' },
                  { label: '緊急投稿（今月）', value: '3', color: 'text-red-600', bg: 'bg-red-50' },
                  { label: '平均既読率', value: '68%', color: 'text-emerald-600', bg: 'bg-emerald-50' },
                  { label: '未読者がいる投稿', value: '8', color: 'text-amber-600', bg: 'bg-amber-50' },
                ].map((kpi) => (
                  <div key={kpi.label} className={`${kpi.bg} rounded-xl p-3`}>
                    <p className="text-xs text-slate-500">{kpi.label}</p>
                    <p className={`text-2xl font-bold ${kpi.color} mt-0.5`}>{kpi.value}</p>
                  </div>
                ))}
              </div>
              <div className="border border-slate-100 rounded-lg overflow-hidden">
                <div className="bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-500">直近の投稿</div>
                {[
                  { title: '【緊急】○○インターでの事故報告', rate: 45, urgent: true },
                  { title: '年末年始の勤務シフトについて', rate: 82, urgent: false },
                  { title: '12月安全運転研修動画を公開', rate: 23, urgent: false },
                ].map((post) => (
                  <div key={post.title} className="flex items-center gap-3 px-3 py-2 border-t border-slate-100">
                    <span className={`text-xs font-medium truncate flex-1 ${post.urgent ? 'text-red-700' : 'text-slate-700'}`}>
                      {post.title}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${post.rate < 30 ? 'bg-red-400' : post.rate < 70 ? 'bg-amber-400' : 'bg-emerald-400'}`}
                          style={{ width: `${post.rate}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-400 w-7 text-right">{post.rate}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* --- Section 2: Board & Filters --- */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm lg:order-1">
              <div className="flex gap-1.5 mb-4 flex-wrap">
                <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5">
                  <span className="text-xs text-slate-400 mr-1">カテゴリ:</span>
                  {['すべて', '事故情報', 'お知らせ', '動画', '写真'].map((c, i) => (
                    <span
                      key={c}
                      className={`px-2 py-0.5 rounded text-xs font-medium ${i === 0 ? 'bg-blue-600 text-white' : 'text-slate-500'}`}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                {[
                  { title: '【緊急】○○での玉突き事故発生', category: '事故情報', urgent: true, time: '2時間前', isNew: true },
                  { title: '12月の安全研修動画を公開しました', category: '動画', urgent: false, time: '1日前', isNew: false },
                  { title: '年末年始の勤務体制について', category: 'お知らせ', urgent: false, time: '3日前', isNew: false },
                ].map((post) => (
                  <div
                    key={post.title}
                    className={`rounded-xl border p-3 ${post.urgent ? 'border-red-300 border-l-4 border-l-red-500 bg-red-50/30' : 'border-slate-200'}`}
                  >
                    <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                      <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${post.urgent ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'}`}>
                        {post.category}
                      </span>
                      {post.urgent && <span className="text-xs px-1.5 py-0.5 rounded font-bold bg-red-500 text-white">緊急</span>}
                      {post.isNew && <span className="text-xs px-1.5 py-0.5 rounded-full font-bold bg-blue-500 text-white">NEW</span>}
                    </div>
                    <p className={`text-sm font-medium ${post.urgent ? 'text-red-900' : 'text-slate-800'}`}>{post.title}</p>
                    <p className="text-xs text-slate-400 mt-1">{post.time}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:order-2">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 rounded-full px-3 py-1.5 mb-4">
                <Newspaper size={12} />
                掲示板 &amp; フィルタリング
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                必要な情報に<br />すぐたどり着ける
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                カテゴリと優先度の組み合わせフィルターで、膨大な投稿の中から必要な情報を素早く見つけられます。
              </p>
              <ul className="space-y-3">
                {[
                  'カテゴリフィルター（事故情報 / お知らせ / 動画 / 写真）',
                  '優先度フィルター（緊急のみ / 通常のみ）',
                  'フィルター状態をURLクエリで保持',
                  '緊急投稿は赤いボーダーで視覚的に強調',
                  '未読投稿に「NEW」バッジを自動表示',
                  '投稿者名・部署・相対時間を一覧表示',
                  'メディア添付の有無をアイコンで表示',
                  '投稿件数のリアルタイム表示',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check size={16} className="text-emerald-600 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* --- Section 3: Read Status --- */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-red-700 bg-red-50 rounded-full px-3 py-1.5 mb-4">
                <CheckSquare size={12} />
                既読管理
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                誰がいつ読んだか、<br />一人も見逃さない
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                投稿ごとの既読率と未読者を従業員単位で把握。既読率が低い投稿は自動的に赤背景でアラート表示されます。
              </p>
              <ul className="space-y-3">
                {[
                  '全投稿の既読率をバーグラフで一覧表示',
                  '既読率30%未満の行を赤背景で警告',
                  '行クリックで未読者・既読者を個別確認',
                  '既読者の既読日時を記録・表示',
                  '未読タブ / 既読タブで素早く切替',
                  '投稿詳細画面でも既読サマリーを確認可能',
                  '対象スタッフ数を表示',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check size={16} className="text-red-600 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 text-xs font-semibold text-slate-500">
                既読管理テーブル（プレビュー）
              </div>
              <div className="divide-y divide-slate-100">
                {[
                  { title: '【緊急】事故報告', rate: 25, read: 3, total: 12, low: true },
                  { title: '年末シフトについて', rate: 83, read: 10, total: 12, low: false },
                  { title: '安全研修動画（12月）', rate: 50, read: 6, total: 12, low: false },
                ].map((row) => (
                  <div key={row.title} className={`px-4 py-3 ${row.low ? 'bg-red-50' : ''}`}>
                    <div className="flex items-center justify-between gap-3">
                      <p className={`text-sm font-medium flex-1 truncate ${row.low ? 'text-red-800' : 'text-slate-800'}`}>
                        {row.title}
                      </p>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs text-slate-400">{row.read}/{row.total}名</span>
                        <div className="flex items-center gap-1.5">
                          <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${row.rate < 30 ? 'bg-red-400' : row.rate < 70 ? 'bg-amber-400' : 'bg-emerald-400'}`}
                              style={{ width: `${row.rate}%` }}
                            />
                          </div>
                          <span className={`text-xs font-medium ${row.rate < 30 ? 'text-red-600' : row.rate < 70 ? 'text-amber-600' : 'text-emerald-600'}`}>
                            {row.rate}%
                          </span>
                        </div>
                      </div>
                    </div>
                    {row.low && (
                      <p className="text-xs text-red-500 mt-1">⚠ 既読率が低い投稿です</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ===== ROLES SECTION ===== */}
      <section id="roles" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">デュアルロールシステム</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              管理職と従業員で、見える画面とできることが変わります
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-blue-50 rounded-2xl border border-blue-100 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-2xl">
                  👔
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">管理職モード</h3>
                  <p className="text-sm text-blue-600 font-medium">すべての機能にアクセス</p>
                </div>
              </div>
              <ul className="space-y-2.5">
                {[
                  { label: 'ダッシュボード', desc: 'KPIと直近投稿を一覧表示' },
                  { label: '掲示板一覧', desc: '全投稿の閲覧・フィルタリング' },
                  { label: '新規投稿', desc: '全社員向け投稿の作成・即時公開' },
                  { label: '既読管理', desc: '従業員別の既読状況を追跡' },
                  { label: '投稿詳細の既読サマリー', desc: '既読数・未読数・既読率を表示' },
                ].map((item) => (
                  <li key={item.label} className="flex items-start gap-2">
                    <Check size={16} className="text-blue-600 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-sm font-medium text-slate-800">{item.label}</span>
                      <span className="text-xs text-slate-500 ml-1">— {item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-emerald-50 rounded-2xl border border-emerald-100 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center text-2xl">
                  👷
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">従業員モード</h3>
                  <p className="text-sm text-emerald-600 font-medium">掲示板の閲覧・既読に特化</p>
                </div>
              </div>
              <ul className="space-y-2.5">
                {[
                  { label: '掲示板一覧', desc: '全投稿の閲覧・フィルタリング' },
                  { label: '投稿詳細', desc: '本文・添付メディアの確認' },
                  { label: '既読ボタン', desc: '確認済みを記録・送信' },
                  { label: 'NEWバッジ', desc: '未読投稿を視覚的に確認' },
                ].map((item) => (
                  <li key={item.label} className="flex items-start gap-2">
                    <Check size={16} className="text-emerald-600 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-sm font-medium text-slate-800">{item.label}</span>
                      <span className="text-xs text-slate-500 ml-1">— {item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-4 border-t border-emerald-200">
                <p className="text-xs text-slate-500">
                  デモユーザー: <span className="font-medium text-slate-700">山田 太郎</span> として動作
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="shrink-0">
              <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1 text-sm">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white shadow-sm text-slate-900 font-medium">
                  <span>👔</span> 管理職モード
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-slate-400">
                  <span>👷</span> 従業員モード
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900">ヘッダーのトグルボタンでいつでも切替可能</p>
              <p className="text-xs text-slate-500 mt-0.5">
                モードはCookieに保存（7日間有効）。次回アクセス時も同じモードが維持されます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FULL SPEC ===== */}
      <section id="spec" className="py-24 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-white mb-3">機能仕様一覧</h2>
            <p className="text-slate-400">ロジボードが備えるすべての機能</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: '管理職ダッシュボード',
                icon: <LayoutDashboard size={15} />,
                items: [
                  'KPIカード — 総投稿数',
                  'KPIカード — 緊急投稿（今月）',
                  'KPIカード — 平均既読率',
                  'KPIカード — 未読者がいる投稿数',
                  '直近5件の投稿テーブル',
                  '投稿別既読率バー（色分け表示）',
                  '新規投稿へのショートカットボタン',
                  '掲示板一覧へのリンク',
                  '管理職以外はリダイレクト',
                ],
              },
              {
                title: '掲示板一覧',
                icon: <Newspaper size={15} />,
                items: [
                  'カード形式の投稿一覧（降順）',
                  'カテゴリフィルター（4種）',
                  '優先度フィルター（緊急/通常）',
                  'フィルターのURLクエリ保持',
                  '緊急投稿の赤ボーダー強調',
                  '未読投稿へのNEWバッジ',
                  '著者名・部署・相対時間表示',
                  'メディア有無のアイコン表示',
                  '投稿件数のリアルタイム表示',
                ],
              },
              {
                title: '投稿詳細',
                icon: <Eye size={15} />,
                items: [
                  'ブレッドクラムナビゲーション',
                  '緊急バナー（緊急投稿時のみ）',
                  'カテゴリ・優先度バッジ表示',
                  '著者名・部署・投稿日時',
                  '本文（改行・スペース保持）',
                  'YouTube動画の埋め込み再生',
                  '画像URLのインライン表示',
                  '既読数/未読数/既読率（管理職）',
                  '既読管理ページへのリンク',
                  '既読ボタン（従業員）',
                  '既読済み表示・確認日時',
                  '掲示板一覧に戻るリンク',
                ],
              },
              {
                title: '新規投稿',
                icon: <PenSquare size={15} />,
                items: [
                  'タイトル入力（必須）',
                  'カテゴリ選択（4種・必須）',
                  '優先度選択（緊急/通常・必須）',
                  '本文テキストエリア（必須）',
                  'メディアURL入力（任意）',
                  'YouTube埋め込みURL対応',
                  '画像URL対応',
                  'ファイル選択UI（デモ版）',
                  '投稿後即時公開・詳細へリダイレクト',
                  '管理職以外はアクセス不可',
                ],
              },
              {
                title: '既読管理',
                icon: <CheckSquare size={15} />,
                items: [
                  '全投稿の既読状況テーブル',
                  '投稿別・既読数/未読数',
                  '既読率バーグラフ（3段階色分け）',
                  '既読率30%未満の赤背景警告',
                  '行クリックで詳細展開',
                  '未読タブ・既読タブの切替',
                  '従業員別の既読状況表示',
                  '既読日時の記録・表示',
                  '全員既読時の完了メッセージ',
                  '対象スタッフ数の表示',
                  '管理職以外はアクセス不可',
                ],
              },
              {
                title: 'カテゴリ・優先度・メディア',
                icon: <Tag size={15} />,
                items: [
                  'カテゴリ: 事故情報（accident）',
                  'カテゴリ: お知らせ（notice）',
                  'カテゴリ: 動画（video）',
                  'カテゴリ: 写真（photo）',
                  '優先度: 通常（normal）',
                  '優先度: 緊急（urgent）',
                  'YouTube URL自動検出・iframe表示',
                  '画像URL対応（img表示）',
                  'カラーバッジによる視覚的区別',
                  '緊急投稿のUI強調（バナー・ボーダー）',
                ],
              },
            ].map((group) => (
              <div key={group.title} className="bg-slate-800 rounded-xl p-5">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                  <span className="text-blue-400">{group.icon}</span>
                  {group.title}
                </h3>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-slate-400">
                      <Check size={11} className="text-blue-400 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 px-6 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            さっそくデモを体験してみましょう
          </h2>
          <p className="text-slate-600 mb-8">
            ログイン不要。管理職・従業員どちらのロールも無料で体験できます。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <form action={startAsManager}>
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-200"
              >
                <span>👔</span>
                管理職として始める
                <ArrowRight size={15} />
              </button>
            </form>
            <form action={startAsStaff}>
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-slate-700 text-sm font-semibold rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors shadow-sm"
              >
                <span>👷</span>
                従業員として始める
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-slate-200 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
              <Truck size={13} className="text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">ロジボード</div>
              <div className="text-xs text-slate-400">社内情報共有システム</div>
            </div>
          </div>
          <div className="text-xs text-slate-400 text-center">
            <p>株式会社サン・エキスプレス</p>
            <p>© 2025 ロジボード デモ版</p>
          </div>
        </div>
      </footer>

    </div>
  )
}
