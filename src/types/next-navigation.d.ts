declare module 'next/navigation' {
    import { AppRouterInstance, Params } from 'next/dist/shared/lib/app-router-context.shared-runtime';
    import { ReadonlyURLSearchParams } from 'next/dist/shared/lib/hooks-client-context.shared-runtime';

    export function useRouter(): AppRouterInstance;
    export function usePathname(): string;
    export function useSearchParams(): ReadonlyURLSearchParams;
    export function useParams<T extends Params = Params>(): T;
    export function useSelectedLayoutSegments(parallelRouteKey?: string): string[];
    export function useSelectedLayoutSegment(parallelRouteKey?: string): string | null;
    export function redirect(url: string, type?: 'push' | 'replace'): never;
    export function permanentRedirect(url: string, type?: 'push' | 'replace'): never;
    export function notFound(): never;
}
