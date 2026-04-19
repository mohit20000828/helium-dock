import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BlogPost {
    id: string;
    title: string;
    content: string;
    slug: string;
    publishedAt: Timestamp;
    author: string;
    excerpt: string;
}
export type UserId = Principal;
export type Timestamp = bigint;
export interface PracticeSession {
    duration: bigint;
    userId: UserId;
    date: Timestamp;
    instrument: string;
}
export interface LessonProgress {
    lessonId: string;
    completedAt: Timestamp;
    userId: UserId;
    completed: boolean;
}
export interface ContactSubmission {
    name: string;
    submittedAt: Timestamp;
    email: string;
    message: string;
}
export interface backendInterface {
    createBlogPost(id: string, title: string, slug: string, excerpt: string, content: string, publishedAt: Timestamp, author: string): Promise<void>;
    getAllBlogPosts(): Promise<Array<BlogPost>>;
    getBlogPostBySlug(slug: string): Promise<BlogPost | null>;
    getLessonProgress(): Promise<Array<LessonProgress>>;
    listContactSubmissions(): Promise<Array<ContactSubmission>>;
    listPracticeSessions(): Promise<Array<PracticeSession>>;
    markLessonComplete(lessonId: string): Promise<void>;
    savePracticeSession(instrument: string, duration: bigint): Promise<void>;
    submitContact(name: string, email: string, message: string): Promise<void>;
}
