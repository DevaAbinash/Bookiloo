import { createFileRoute } from '@tanstack/react-router';
import { LiveFeed } from '@/features/edushare/live';
export const Route = createFileRoute('/explore')({component:()=> <LiveFeed explore/>});
