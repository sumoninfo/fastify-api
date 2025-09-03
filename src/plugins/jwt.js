import fp from 'fastify-plugin';

export default fp(async (app) => {
    app.register(import('@fastify/jwt'), {
        secret: 'super-secret-key' // in real apps use env var
    });

    app.decorate("authenticate", async function (request, reply) {
        try {
            await request.jwtVerify();
        } catch (err) {
            reply.send(err);
        }
    });
});
