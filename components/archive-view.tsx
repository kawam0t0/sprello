"use client"

import { Eye, Trash2, RotateCcw } from "lucide-react"
import type { Card } from "@/types/database"
import { normalizeCategory, prefFromAddress } from "@/types/database"

type Row = Card & { listTitle: string }

// YYYY-MM-DD → YYYY/MM/DD。未設定は —
function fmtDate(s?: string | null): string {
  if (!s) return "—"
  const d = new Date(s)
  if (isNaN(d.getTime())) return "—"
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}`
}

const KYUSHU = new Set(["福岡県", "佐賀県", "長崎県", "熊本県", "大分県", "宮崎県", "鹿児島県"])

function prefOf(c: Row): string {
  return c.prefecture || prefFromAddress(c.address) || ""
}

function brandOf(c: Row): string {
  if (KYUSHU.has(prefOf(c))) return "SPB九州"
  return normalizeCategory(c.category ?? c.brand)
}

// 「落ち（アーカイブ）」ビュー。失注/ネタ消滅したプロジェクトの保管場所。
// 通常ビューには出さず、ここでのみ一覧・復元（Dヨミへ戻す）・削除ができる。
export function ArchiveView({
  cards,
  onOpen,
  onRestore,
  onDelete,
}: {
  cards: Row[]
  onOpen: (card: Card) => void
  onRestore: (card: Card) => void
  onDelete: (card: Card) => void
}) {
  return (
    <div className="p-3 sm:p-5">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-gray-800">落ち（アーカイブ）</h2>
        <p className="mt-1 text-sm text-gray-500">
          失注・ネタが消滅したプロジェクトの保管場所です。ボードや出店計画など通常の画面には表示されません。「戻す」でDヨミへ復活できます。
        </p>
      </div>
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="bg-[#1b2b4b] text-xs text-white">
              <th className="px-3 py-3 font-semibold">プロジェクト名</th>
              <th className="px-3 py-3 font-semibold">ブランド</th>
              <th className="px-3 py-3 font-semibold">都道府県</th>
              <th className="px-3 py-3 text-center font-semibold">OPEN予定日</th>
              <th className="px-3 py-3 text-center font-semibold">操作</th>
            </tr>
          </thead>
          <tbody>
            {cards.map((card, i) => (
              <tr key={card.id} className={i % 2 ? "bg-gray-50" : "bg-white"}>
                <td className="border-t border-gray-100 px-3 py-2.5">
                  <button
                    onClick={() => onOpen(card)}
                    className="text-left font-semibold text-gray-900 hover:text-[#1b4da0] hover:underline"
                  >
                    {card.store_name || card.title}
                  </button>
                </td>
                <td className="whitespace-nowrap border-t border-gray-100 px-3 py-2.5 text-gray-700">
                  {brandOf(card)}
                </td>
                <td className="whitespace-nowrap border-t border-gray-100 px-3 py-2.5 text-gray-700">
                  {prefOf(card) || "—"}
                </td>
                <td className="whitespace-nowrap border-t border-gray-100 px-3 py-2.5 text-center tabular-nums">
                  {fmtDate(card.open_date)}
                </td>
                <td className="whitespace-nowrap border-t border-gray-100 px-3 py-2.5 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={() => onOpen(card)}
                      className="inline-flex items-center gap-1 rounded border border-[#1b4da0]/40 bg-blue-50 px-2 py-1 text-xs font-medium text-[#1b4da0] hover:bg-blue-100"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      詳細
                    </button>
                    <button
                      onClick={() => onRestore(card)}
                      className="inline-flex items-center gap-1 rounded border border-emerald-400/50 bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-100"
                      title="Dヨミへ戻す"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      戻す
                    </button>
                    <button
                      onClick={() => onDelete(card)}
                      className="rounded p-1 text-gray-300 hover:bg-red-50 hover:text-red-600"
                      title="完全に削除"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {cards.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-gray-400">
                  落ちプロジェクトはありません
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
