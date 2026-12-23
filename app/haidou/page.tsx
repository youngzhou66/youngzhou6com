import type { Metadata } from 'next';
import HaidouPageContent from '@/components/haidou/HaidouPageContent';

export const metadata: Metadata = {
  title: '海斗智能分组 · LOL 开黑工具',
  description: '海克斯大乱斗 5v5 无位置分组工具，专属评级与独立战绩统计',
};

export default function HaidouPage() {
  return <HaidouPageContent />;
}
