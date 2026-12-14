import fs from 'node:fs';
import path from 'node:path';
import { allOfficialPages } from '../src/data/pagesIndex';
import { faqCategories } from '../src/data/pagesPart3';
import { ContentBlock, OfficialPage } from '../src/data/types';

function escapeYaml(value: string): string {
  return `"${value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

function buildFrontMatter(page: OfficialPage): string {
  const lines: string[] = [
    '---',
    `title: ${escapeYaml(page.title)}`,
    `navTitle: ${escapeYaml(page.navTitle)}`,
    `slug: ${escapeYaml(page.slug)}`,
  ];

  if (page.aliases && page.aliases.length > 0) {
    lines.push('aliases:');
    for (const alias of page.aliases) {
      lines.push(`  - ${escapeYaml(alias)}`);
    }
  }

  lines.push(`category: ${escapeYaml(page.category)}`);
  lines.push(`description: ${escapeYaml(page.subtitle)}`);
  lines.push(`order: ${page.number}`);

  if (page.lastUpdated) {
    lines.push(`lastUpdated: ${escapeYaml(page.lastUpdated)}`);
  }

  lines.push('publisher: "GBI Corp"');
  lines.push('siteUrl: "https://gents.my.id"');
  lines.push('contactEmail: "halo@gents.my.id"');
  lines.push('contactWhatsApp: "0858 5248 8293"');
  lines.push('---');

  return lines.join('\n');
}

function renderBlockToMarkdown(block: ContentBlock): string {
  switch (block.type) {
    case 'paragraph':
      return block.text;

    case 'subheading':
      return `### ${block.text}`;

    case 'list':
      return block.items
        .map((item) => {
          const prefix = item.lead ? `**${item.lead}:** ` : '';
          const linkSuffix = item.linkSlug
            ? ` ([${item.linkLabel || 'Lihat detail'}](${item.linkSlug}))`
            : '';
          return `- ${prefix}${item.text}${linkSuffix}`;
        })
        .join('\n');

    case 'ordered-list':
      return block.items
        .map((item, index) => {
          const prefix = item.lead ? `**${item.lead}:** ` : '';
          const linkSuffix = item.linkSlug
            ? ` ([${item.linkLabel || 'Lihat detail'}](${item.linkSlug}))`
            : '';
          return `${index + 1}. ${prefix}${item.text}${linkSuffix}`;
        })
        .join('\n');

    case 'callout': {
      const header = block.title ? `> **${block.title}**\n>\n` : '';
      return `${header}> ${block.text}`;
    }

    case 'key-value': {
      const header = '| Keterangan | Detail |\n| :--- | :--- |';
      const rows = block.rows.map((r) => {
        const val = r.note ? `${r.value} (${r.note})` : r.value;
        return `| **${r.label}** | ${val} |`;
      });
      return [header, ...rows].join('\n');
    }

    case 'link-grid':
      return block.items
        .map((item) =>
          item.description
            ? `- [${item.label}](${item.slug}) — ${item.description}`
            : `- [${item.label}](${item.slug})`
        )
        .join('\n');
  }
}

function renderFaqMarkdown(): string {
  const intro =
    'Selamat datang di **Pusat Bantuan gents**. Temukan panduan praktis seputar akun, pembuatan konten, fitur interaksi, layanan transaksi, hingga keamanan pengguna.';

  const categoriesMd = faqCategories
    .map((cat) => {
      const itemsMd = cat.items
        .map((item) => {
          const answers = item.answer.join('\n\n');
          return `### ${item.question}\n\n${answers}`;
        })
        .join('\n\n');
      return `## ${cat.title}\n\n${itemsMd}`;
    })
    .join('\n\n');

  return `${intro}\n\n${categoriesMd}`;
}

function renderPageMarkdown(page: OfficialPage): string {
  const parts: string[] = [buildFrontMatter(page), '', `# ${page.title}`, ''];

  if (page.lastUpdated) {
    parts.push(`**Pembaruan Terakhir:** ${page.lastUpdated}`, '');
  }

  if (page.specialView === 'faq') {
    parts.push(renderFaqMarkdown(), '');
    return parts.join('\n');
  }

  for (const section of page.sections) {
    parts.push(`## ${section.title}`, '');
    for (const block of section.blocks) {
      parts.push(renderBlockToMarkdown(block), '');
    }
  }

  return parts.join('\n');
}

const outDir = path.resolve(process.cwd(), 'content/pages');
fs.mkdirSync(outDir, { recursive: true });

for (const page of allOfficialPages) {
  const fileName = `${page.slug.replace(/^\//, '')}.md`;
  const targetPath = path.join(outDir, fileName);
  const content = renderPageMarkdown(page);
  fs.writeFileSync(targetPath, content, 'utf8');
}

console.log(`Generated ${allOfficialPages.length} Markdown files in ${outDir}`);
