// server.js
import Fastify from 'fastify';
import cors from '@fastify/cors';
import swagger from '@fastify/swagger';
import swaggerUI from '@fastify/swagger-ui';

const app = Fastify({logger: true});
await app.register(cors, {origin: true});

await app.register(swagger, {openapi: {info: {title: 'API', version: '1.0.0'}}});
await app.register(swaggerUI, {routePrefix: '/docs'});

// basic routes
app.get('/', async () => ({ok: true, message: 'Hello Fastify 👋'}));
app.get('/healthz', async () => ({status: 'ok'}));

// example with validation (JSON Schema)
app.post('/echo', {
    schema: {
        body: {
            type: 'object',
            required: ['name'],
            additionalProperties: false,
            properties: {
                name: {type: 'string', minLength: 1}
            }
        }
    }
}, async (request) => {
    const {name} = request.body;
    return {greeting: `Hi, ${name}!`};
});

try {
    await app.listen({port: 3000, host: '0.0.0.0'});
} catch (err) {
    app.log.error(err);
    process.exit(1);
}
