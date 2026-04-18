export type TimelineEvent = {
  year: string;
  title: string;
  description: string;
  tags?: string[];
};

export const events: TimelineEvent[] = [
  {
    year: '2018',
    title: '大学でロボティクスを専攻',
    description: 'ロボット工学・制御工学を学び、研究室で移動ロボットの制御に携わる',
  },
  {
    year: '2020',
    title: '組込みエンジニアとして就職',
    description: 'ロボット関連企業で組込みソフトウェア開発に従事',
  },
  {
    year: '2021',
    title: 'B-SKY Lab 活動開始',
    description: '個人でのロボット制作・技術発信をスタート。ブログ・SNSでの情報共有を開始',
  },
  {
    year: '2022',
    title: 'Maker Faire Tokyo 出展',
    description: 'ヘビ型ロボットなどの自作ロボットを出展、多くの来場者と交流',
  },
  {
    year: '2023',
    title: 'フリーランスとして独立',
    description: 'ロボティクスを中心としたフリーランスエンジニアとして活動を開始',
  },
  {
    year: '現在',
    title: 'ロボティクスエンジニアとして活動中',
    description: 'ロボット開発・基板設計・技術コンサルティングなど幅広く活動',
  },
];
