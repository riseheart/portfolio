import { APP_FEATURES, type AppFeature, type LegalApp, PUBLISHER } from './apps';

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  list: readonly string[];
  note: string;
}

export interface LegalDataTable {
  head: readonly string[];
  rows: readonly (readonly string[])[];
}

/** Phần nội dung chỉ áp dụng khi app bật cờ tính năng tương ứng. */
interface LegalModule {
  /** Thay nguyên section cùng `id` trong bản gốc. */
  replace: readonly LegalSection[];
  /** Section mới, chèn sau section neo khai trong `APPEND_AFTER`. */
  append: readonly LegalSection[];
  /** Dòng thêm vào bảng dữ liệu (chỉ Chính sách bảo mật có bảng). */
  dataRows: readonly (readonly string[])[];
}

/** Một tài liệu trong `content.json`: `privacy` hoặc `terms`. */
export interface LegalSource {
  title: string;
  sections: readonly LegalSection[];
  modules: Record<AppFeature, LegalModule>;
  dataTable?: LegalDataTable;
}

export type LegalKind = 'privacy' | 'terms';

/**
 * Section neo cho từng module — quyết định phần thêm nằm ở đâu trong tài liệu.
 * Tách khỏi JSON vì đây là cấu trúc, không phải văn bản.
 */
const APPEND_AFTER: Record<LegalKind, Record<AppFeature, string>> = {
  privacy: { ads: 'share', iap: 'share' },
  terms: { ads: 'third-party', iap: 'licence' },
};

/**
 * Thay token `{tên}` bằng giá trị thật. Token lạ ném lỗi ngay lúc build thay vì
 * đẩy một chỗ trống ra tài liệu pháp lý đã publish.
 */
function fill(text: string, vars: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = vars[key];
    if (value === undefined) {
      throw new Error(`Token {${key}} không có giá trị — kiểm tra lib/legal/document.ts`);
    }
    return value;
  });
}

function fillSection(section: LegalSection, vars: Record<string, string>): LegalSection {
  return {
    id: section.id,
    heading: fill(section.heading, vars),
    paragraphs: section.paragraphs.map((p) => fill(p, vars)),
    list: section.list.map((item) => fill(item, vars)),
    note: fill(section.note, vars),
  };
}

/**
 * `2026-07-30` → `30 July 2026`. Cố định `en-GB` (không dùng locale máy chủ
 * build) và tháng viết chữ: `07/03` đọc là tháng Ba hay tháng Bảy tuỳ người, mơ
 * hồ trong tài liệu pháp lý thì không chấp nhận được.
 */
export function formatLegalDate(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
}

interface BuildInput {
  kind: LegalKind;
  source: LegalSource;
  app: LegalApp;
}

/**
 * Ghép tài liệu cuối cùng cho một app: lấy nội dung gốc, áp các module theo cờ
 * tính năng của app, rồi điền thông tin của app và nhà phát hành.
 */
export function buildLegalDocument({ kind, source, app }: BuildInput): {
  sections: LegalSection[];
  dataTable?: LegalDataTable;
} {
  const vars: Record<string, string> = {
    app: app.name,
    publisher: PUBLISHER.name,
    email: PUBLISHER.email,
    address: PUBLISHER.address,
    jurisdiction: PUBLISHER.jurisdiction,
    retention: String(app.analyticsRetentionMonths),
  };

  const sections: LegalSection[] = [...source.sections];
  const extraRows: (readonly string[])[] = [];
  // Nhiều module dùng chung một section neo — đếm để cái sau nằm sau cái trước
  // thay vì chen lên trên.
  const inserted = new Map<string, number>();

  // Duyệt theo APP_FEATURES, không theo `app.features`, để thứ tự các phần
  // trong tài liệu không đổi khi bạn khai cờ theo thứ tự khác.
  for (const feature of APP_FEATURES) {
    if (!app.features.includes(feature)) continue;
    const legalModule = source.modules[feature];

    for (const replacement of legalModule.replace) {
      const index = sections.findIndex((section) => section.id === replacement.id);
      if (index === -1) {
        throw new Error(`Module '${feature}' thay section '${replacement.id}' không tồn tại`);
      }
      sections[index] = replacement;
    }

    if (legalModule.append.length > 0) {
      const anchor = APPEND_AFTER[kind][feature];
      const anchorIndex = sections.findIndex((section) => section.id === anchor);
      if (anchorIndex === -1) {
        throw new Error(`Section neo '${anchor}' của module '${feature}' không tồn tại`);
      }
      const offset = inserted.get(anchor) ?? 0;
      sections.splice(anchorIndex + 1 + offset, 0, ...legalModule.append);
      inserted.set(anchor, offset + legalModule.append.length);
    }

    extraRows.push(...legalModule.dataRows);
  }

  return {
    sections: sections.map((section) => fillSection(section, vars)),
    dataTable: source.dataTable && {
      head: source.dataTable.head,
      rows: [...source.dataTable.rows, ...extraRows].map((row) =>
        row.map((cell) => fill(cell, vars)),
      ),
    },
  };
}
