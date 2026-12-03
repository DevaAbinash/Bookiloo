import { createFileRoute } from '@tanstack/react-router';
import { LiveAuth } from '@/features/edushare/live';
export const Route = createFileRoute('/register')({component:()=> <LiveAuth register/>});
