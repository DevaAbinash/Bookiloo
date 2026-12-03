import { createFileRoute } from '@tanstack/react-router';
import { LiveFeed } from '@/features/edushare/live';
export const Route = createFileRoute('/welcome')({component:()=> <LiveFeed/>});
