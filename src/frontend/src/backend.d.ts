import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;

export interface Game {
    id: bigint;
    title: string;
    genre: string;
    description: string;
    rating: string;
    playerCount: string;
    releaseYear: bigint;
    coverColor: string;
}

export interface ForumPost {
    id: bigint;
    title: string;
    content: string;
    category: string;
    author: string;
    replies: bigint;
    views: bigint;
    createdAt: string;
}

export interface Stats {
    totalGames: bigint;
    totalPosts: bigint;
}

export interface backendInterface {
    getGames(): Promise<Game[]>;
    getForumPosts(): Promise<ForumPost[]>;
    addForumPost(title: string, content: string, category: string, author: string): Promise<ForumPost>;
    incrementPostViews(postId: bigint): Promise<void>;
    getStats(): Promise<Stats>;
    _initializeAccessControlWithSecret(secret: string): Promise<void>;
}
