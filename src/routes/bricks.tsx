import { createFileRoute, redirect } from "@tanstack/react-router";

const TARGET_URL = "https://bricks.thegenesismoment.com";

export const Route = createFileRoute("/bricks")({
  beforeLoad: ({ location }) => {
    const search = location.searchStr
      ? location.searchStr.startsWith("?")
        ? location.searchStr
        : `?${location.searchStr}`
      : "";
    throw redirect({
      href: `${TARGET_URL}${search}`,
      statusCode: 307,
    });
  },
});