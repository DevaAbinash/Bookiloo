import { createFileRoute } from '@tanstack/react-router';
import { LiveUpload } from '@/features/edushare/live';
export const Route = createFileRoute('/upload')({component:()=> <LiveUpload/>});
