export type TimelineEvent = {
  year: string;
  title: string;
  description: string;
  tags?: string[];
  link?: { label: string; href: string };
};

export const events: TimelineEvent[] = [
  {
    year: '2013',
    title: '高専ロボコン',
    description: '金属加工からシステム設計まで，ロボットを作る一通りの基礎に触れる．',
  },
  {
    year: '2018',
    title: 'つくばチャレンジ',
    description:
      '研究室チームでつくばチャレンジに参加．自律移動ロボットの基礎や，人間社会に適したロボットの形状デザインについて学ぶ．',
  },
  {
    year: '2020',
    title: '大学院でロボティクスを専攻',
    description: '主に自律移動ロボットやヘビ型ロボットの制御に関する研究へ従事．',
  },
  {
    year: '2022',
    title: 'IT企業へ就職',
    description: 'SW開発の基礎を学ぶ．現在進行中．',
  },
  {
    year: '2023',
    title: '自作ヘビロボ',
    description: '受動輪型の自作ヘビ型ロボット[ｽﾈｰｸﾁｬﾝ]を開発．',
    link: { label: 'BSL-Snake', href: '/portfolio/bsl-snake.html' },
  },
  {
    year: '2024',
    title: '自作倒立振子',
    description: '対抗二輪型倒立振子[ﾀｲﾘﾝﾁｬﾝ]をOSSとして公開．',
    link: { label: 'BSL-Balancer', href: '/portfolio/bsl-balancer.html' },
  },
  {
    year: '2025',
    title: '自作QDD二脚',
    description: 'QDD BLDCを使った二脚ロボット[青舶]の開発を開始．',
    link: { label: 'BSL-Droid', href: '/portfolio/bsl-droid.html' },
  },
  {
    year: '現在',
    title: 'ロボット開発者として活動中',
    description: '個人でのロボット開発を継続．興味や御縁の赴くままに色々なロボットに関わっています．\n「楽しい」と「好き」が呼ぶ方へただ歩き続けるだけ！',
  },
];
