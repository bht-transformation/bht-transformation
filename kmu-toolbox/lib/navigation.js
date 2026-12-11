if (new URLSearchParams(location.search).get("local") === "1") {
  for (const link of document.querySelectorAll("a[data-keep-local]")) {
    const url = new URL(link.href);
    url.searchParams.set("local", "1");
    link.href = url.href;
  }
}
