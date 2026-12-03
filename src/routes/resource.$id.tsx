import { createFileRoute } from '@tanstack/react-router';
import { LiveFeed } from '@/features/edushare/live';
export const Route = createFileRoute('/resource/$id')({component:()=> <LiveFeed/>});
