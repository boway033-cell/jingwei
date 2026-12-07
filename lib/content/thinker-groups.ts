/**
 * 人物四组，只映射已有条目的 slug，不改写生平、观点或书目。
 * 分组对照乔治·瑞泽尔《现代社会学理论》第7版（中译通行本，目录与双语第7版一致），
 * 不是马尔科姆·沃特斯的章节。文库本身也没有按沃特斯分章。
 *
 * 顺序即界面顺序：中国、古典、现代、后现代。组内顺序顺着该书章节，方便对照课本查阅。
 * 中国一组不在该书里：thinkers-cn 的全部键，加上费孝通。费孝通只出现在这里。
 * 古典：第1章早期传统（马克思、涂尔干、韦伯、齐美尔），加上第6章符号互动论的历史源头米德，
 * 以及第2章历史概要里的杜波依斯。二人是后来流派的源头，不放进流派正文。
 * 葛兰西在第4章「西方新马克思主义」，属于现代的主要流派，不归古典。
 * 现代：第3章到第11章。第5章系统理论的卢曼归现代，不归后现代。
 * 哈贝马斯在批判理论与现代性两章都站在现代一边，批评后现代。
 * 鲍曼后来改用液态现代性，不归后现代。
 * 后现代：第13章后结构与后现代社会理论（福柯、巴特勒、萨义德、鲍德里亚、利奥塔）。
 */

export const THINKER_GROUPS = [
  {
    id: "cn",
    label: "中国",
    lede: "从社区研究和社会调查，到改革以后的分层、组织与个体化。费孝通只在这一组。",
    slugs: [
      "wu-wenzao",
      "pan-guangdan",
      "sun-benwen",
      "tao-menghe",
      "chen-da",
      "li-jinghan",
      "fei",
      "yang-maochun",
      "lin-yaohua",
      "yang-qingkun",
      "qu-tongzu",
      "lu-xueyi",
      "zheng-hangsheng",
      "su-guoxun",
      "jin-yaoji",
      "bian-yanjie",
      "zhai-xuewei",
      "zhou-xueguang",
      "zhao-dingxin",
      "sun-liping",
      "yan-yunxiang",
      "li-peilin",
      "huang-zongzhi",
      "ye-qizheng",
    ],
  },
  {
    id: "classical",
    label: "古典",
    lede: "马克思、涂尔干、韦伯、齐美尔，加上符号互动论的源头米德，以及写种族理论的杜波依斯。",
    slugs: ["marx", "durkheim", "weber", "simmel", "mead", "dubois"],
  },
  {
    id: "modern",
    label: "现代",
    lede: "结构功能论、系统理论、冲突论、互动与常人方法，再到实践、结构化和现代性。卢曼归在现代。哈贝马斯批评后现代，仍在这里。葛兰西在新马克思主义一章，不放进古典。",
    slugs: [
      "parsons",
      "merton",
      "mills",
      "gramsci",
      "wallerstein",
      "luhmann",
      "goffman",
      "garfinkel",
      "collins",
      "bourdieu",
      "giddens",
      "habermas",
      "beck",
      "bauman",
    ],
  },
  {
    id: "postmodern",
    label: "后现代",
    lede: "后结构与后现代社会理论：福柯、巴特勒、萨义德、鲍德里亚、利奥塔。",
    slugs: ["foucault", "butler", "said", "baudrillard", "lyotard"],
  },
] as const;

export type ThinkerGroup = (typeof THINKER_GROUPS)[number];
export type ThinkerGroupId = ThinkerGroup["id"];

const GROUP_BY_SLUG = new Map<string, ThinkerGroup>();
for (const group of THINKER_GROUPS) {
  for (const slug of group.slugs) GROUP_BY_SLUG.set(slug, group);
}

export function isThinkerGroupId(value: string | null | undefined): value is ThinkerGroupId {
  return THINKER_GROUPS.some((group) => group.id === value);
}

export function thinkerGroupById(id: ThinkerGroupId): ThinkerGroup {
  const group = THINKER_GROUPS.find((item) => item.id === id);
  if (!group) throw new Error(`未知人物分组 ${id}`);
  return group;
}

export function groupForThinker(slug: string): ThinkerGroup | undefined {
  return GROUP_BY_SLUG.get(slug);
}

export function thinkerGroupPath(id: ThinkerGroupId): string {
  return `/thinkers?group=${id}`;
}

export function orderThinkersInGroup<T extends { slug: string }>(entries: readonly T[], group: ThinkerGroup): T[] {
  const rank = new Map<string, number>(group.slugs.map((slug, index) => [slug, index]));
  return entries
    .filter((entry) => rank.has(entry.slug))
    .slice()
    .sort((a, b) => (rank.get(a.slug) ?? 0) - (rank.get(b.slug) ?? 0));
}

const GROUP_LABELS = ["中国", "古典", "现代", "后现代"] as const;

/** 种子文库里的每个人物必须而且只能落入一组。费孝通只归中国。 */
export function assertThinkerGroups(slugs: readonly string[]): void {
  const labels = THINKER_GROUPS.map((group) => group.label);
  if (labels.join("\0") !== GROUP_LABELS.join("\0")) {
    throw new Error(`人物分组顺序应为中国、古典、现代、后现代，当前是 ${labels.join("、")}`);
  }

  const owner = new Map<string, ThinkerGroupId>();
  for (const group of THINKER_GROUPS) {
    const seen = new Set<string>();
    for (const slug of group.slugs) {
      if (seen.has(slug) || owner.has(slug)) throw new Error(`人物分组重复 ${slug}`);
      seen.add(slug);
      owner.set(slug, group.id);
    }
  }

  if (owner.get("fei") !== "cn") throw new Error("费孝通必须归在中国，且不能重复");

  const corpus = new Set(slugs);
  for (const slug of corpus) {
    if (!owner.has(slug)) throw new Error(`人物未分组 ${slug}`);
  }
  for (const slug of owner.keys()) {
    if (!corpus.has(slug)) throw new Error(`分组指向不存在的人物 ${slug}`);
  }
}
