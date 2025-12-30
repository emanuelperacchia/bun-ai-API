const server = Bun.serve({
    port: process.env.Port ?? 3000,
    async fetch(req) {
        return new Response("API de Bun esté funcionando correctamente");
    }
})

console.log(`Server is runing in ${server.url}:${server.port}`);