import { useMe } from "./use-me";

export function useCurrentUser() {
    const { data, ...rest } = useMe();

    return {
        user: data,
        ...rest,
    };
}