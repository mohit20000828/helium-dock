import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { BlogPost, LessonProgress, PracticeSession } from "../backend";

export function useGetAllBlogPosts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BlogPost[]>({
    queryKey: ["blogPosts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBlogPosts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetBlogPostBySlug(slug: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BlogPost | null>({
    queryKey: ["blogPost", slug],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBlogPostBySlug(slug);
    },
    enabled: !!actor && !isFetching && !!slug,
  });
}

export function useListPracticeSessions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PracticeSession[]>({
    queryKey: ["practiceSessions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPracticeSessions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetLessonProgress() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<LessonProgress[]>({
    queryKey: ["lessonProgress"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLessonProgress();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSavePracticeSession() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      instrument,
      duration,
    }: { instrument: string; duration: bigint }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.savePracticeSession(instrument, duration);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["practiceSessions"] }),
  });
}

export function useMarkLessonComplete() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (lessonId: string) => {
      if (!actor) throw new Error("Actor not available");
      return actor.markLessonComplete(lessonId);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["lessonProgress"] }),
  });
}

export function useSubmitContact() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      name,
      email,
      message,
    }: {
      name: string;
      email: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitContact(name, email, message);
    },
  });
}

export function useCreateBlogPost() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (post: {
      id: string;
      title: string;
      slug: string;
      excerpt: string;
      content: string;
      publishedAt: bigint;
      author: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createBlogPost(
        post.id,
        post.title,
        post.slug,
        post.excerpt,
        post.content,
        post.publishedAt,
        post.author,
      );
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["blogPosts"] }),
  });
}

export type { BlogPost, PracticeSession, LessonProgress };
