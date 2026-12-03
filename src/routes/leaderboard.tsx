import { createFileRoute } from '@tanstack/react-router';
import { LiveLeaderboard } from '@/features/edushare/live';
export const Route = createFileRoute('/leaderboard')({component:()=> <LiveLeaderboard/>});
