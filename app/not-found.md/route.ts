const markdown = `# Page not found

There is no page at this address. These are the pages on chibu.dev:

- [Home](https://chibu.dev/)
- [Orta](https://chibu.dev/orta)
- [Knowledge CI](https://chibu.dev/knowledge-ci)
- [Ledgerly](https://chibu.dev/ledgerly)
- [SyncTask](https://chibu.dev/synctask)
- [llms.txt](https://chibu.dev/llms.txt)
`;

export function GET() {
	return new Response(markdown, {
		status: 404,
		headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" },
	});
}
