import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ForumPost, Game, Stats } from "../backend.d";
import { useActor } from "./useActor";

export function useGames() {
  const { actor, isFetching } = useActor();
  return useQuery<Game[]>({
    queryKey: ["games"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await (actor as any).getGames();
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    retry: 3,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 10000),
  });
}

export function useForumPosts() {
  const { actor, isFetching } = useActor();
  return useQuery<ForumPost[]>({
    queryKey: ["forumPosts"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await (actor as any).getForumPosts();
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    retry: 3,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 10000),
  });
}

export function useStats() {
  const { actor, isFetching } = useActor();
  return useQuery<Stats>({
    queryKey: ["stats"],
    queryFn: async () => {
      if (!actor) return { totalGames: 0n, totalPosts: 0n };
      try {
        return await (actor as any).getStats();
      } catch {
        return { totalGames: 0n, totalPosts: 0n };
      }
    },
    enabled: !!actor && !isFetching,
    retry: 3,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 10000),
  });
}

export function useAddForumPost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      title,
      content,
      category,
      author,
    }: {
      title: string;
      content: string;
      category: string;
      author: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return (actor as any).addForumPost(title, content, category, author);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["forumPosts"] });
    },
  });
}

type ShoppingItem = { name: string; amount: number; quantity: bigint };

export function useCreateCheckoutSession() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      items,
      successUrl,
      cancelUrl,
    }: {
      items: ShoppingItem[];
      successUrl: string;
      cancelUrl: string;
    }): Promise<string | null> => {
      if (!actor) throw new Error("Not connected");
      try {
        const result = await (actor as any).createCheckoutSession(
          items,
          successUrl,
          cancelUrl,
        );
        if (result && typeof result === "object" && "ok" in result) {
          return (result as any).ok?.url ?? null;
        }
        if (result && typeof result === "object" && "url" in result) {
          return (result as any).url ?? null;
        }
        if (typeof result === "string") return result;
        return null;
      } catch (e) {
        console.error("createCheckoutSession error", e);
        return null;
      }
    },
  });
}

export function useIsStripeConfigured() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["stripeConfigured"],
    queryFn: async () => {
      if (!actor) return false;
      try {
        return await (actor as any).isStripeConfigured();
      } catch {
        return false;
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetStripeConfiguration() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      secretKey,
      allowedCountries,
    }: { secretKey: string; allowedCountries: string[] }) => {
      if (!actor) throw new Error("Not connected");
      return (actor as any).setStripeConfiguration({
        secretKey,
        allowedCountries,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stripeConfigured"] });
    },
  });
}
