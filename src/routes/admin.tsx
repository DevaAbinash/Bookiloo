import { createFileRoute } from '@tanstack/react-router';
import { LiveAdmin } from '@/features/edushare/live';
export const Route = createFileRoute('/admin')({component:()=> <LiveAdmin/>});
