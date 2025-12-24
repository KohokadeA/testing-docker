// Require the framework and instantiate it
const fastify = require('fastify')({ logger: true });

// Declare the route
fastify.get('/hello-world', async (request, reply) => {
    return { hello: 'world' };
});

// Run the server!
const start = async () => {
    try {
        // It is crucial to set host to '0.0.0.0' when running in Docker
        // so it listens on all network interfaces, not just localhost.
        await fastify.listen({ port: 3000, host: '0.0.0.0' });
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};

start();