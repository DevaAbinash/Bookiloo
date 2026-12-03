import { createFileRoute } from '@tanstack/react-router';
import { LiveProfile } from '@/features/edushare/live';
export const Route = createFileRoute('/settings')({component:()=> <LiveProfile/>});
