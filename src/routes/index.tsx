import { createFileRoute } from "@tanstack/react-router";
import App from "../App.jsx";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Clinical Scales" }] }),
  component: App,
});
