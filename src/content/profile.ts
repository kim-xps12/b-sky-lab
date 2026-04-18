export type TimelineEvent = {
  year: string;
  title: string;
  description: string;
  tags?: string[];
};

export const events: TimelineEvent[] = [
  {
    year: '2013',
    title: '高専ロボコン',
    description: 'ロボットを作る一通りの基礎に触れる．',
  },
  {
    year: '2020',
    title: '大学でロボティクスを専攻',
    description: '主に自律移動ロボットやヘビ型ロボットの制御に関する研究へ従事．',
  },
  {
    year: '2020',
    title: 'IT企業へ就職',
    description: 'SW開発の基礎を学ぶ．現在進行中．',
  },
  {
    year: '現在',
    title: 'ロボット開発者として活動中',
    description: '個人でのロボット開発を継続．興味や御縁の赴くままに色々なロボットに関わっています．',
  },
];
