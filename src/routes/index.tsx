import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/eno-home";
import { pageHead } from "@/lib/eno-data";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Imagine. Challenge. Draw.",
      "Manga and illustration classes with Eno Haro in London and online. Find your first line or create your own original character.",
    ),
  component: Home,
});
