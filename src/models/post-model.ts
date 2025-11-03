export interface Post {
  id: number;
  title: string;
  content: string;
}

export const posts: Post[] = [
  { id: 1, title: "Post A", content: "Konten A" },
  { id: 2, title: "Post B", content: "Konten B" }
];
