-- 「落ち（アーカイブ）」段階を追加する。
-- 失注・ネタ消滅したプロジェクトの保管場所。Dヨミ の下（最下段）に置く。
-- このリストに入れたカードは、ボード/出店計画/タイムライン/マップ/店舗一覧 からは除外され、
-- 専用の「落ち」画面でのみ一覧・復元・削除できる（データは消えない）。
-- 対象ボード: 550e8400-e29b-41d4-a716-446655440000
-- Supabase の SQL Editor で実行 →「Run without RLS」でOK。冪等（何度実行しても同じ）。

-- 「落ち」列が無ければ作成（Dヨミ=7 の次 = 8）
insert into lists (board_id, title, position)
select '550e8400-e29b-41d4-a716-446655440000', '落ち', 8
where not exists (
  select 1 from lists
  where board_id = '550e8400-e29b-41d4-a716-446655440000' and title = '落ち'
);

-- 並び順を統一（落ち＝最下段 8）
update lists set position = 8
where board_id = '550e8400-e29b-41d4-a716-446655440000' and title = '落ち';
