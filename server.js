import Fastify from 'fastify';
import swagger from '@fastify/swagger';
import swaggerUI from '@fastify/swagger-ui';
import jwtPlugin from './src/plugins/jwt.js';
import authRoutes from './src/routes/auth.js';
import userRoutes from './src/routes/user.js';

const app = Fastify({
    logger: true,
    ajv: {
        customOptions: {
            strict: false, // disable strict mode
            keywords: ['example'] // allow example keyword
        }
    }
});

// Swagger setup
await app.register(swagger, {
    openapi: {
        info: {
            title: 'Fastify API',
            description: 'API documentation with Swagger',
            version: '1.0.0'
        },
        servers: [
            { url: 'http://localhost:3000', description: 'Local dev' }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        },
        security: [{ bearerAuth: [] }] // default apply to all routes
    }
});

await app.register(swaggerUI, {
    routePrefix: '/docs',
    uiConfig: { docExpansion: 'list', deepLinking: false },
    staticCSP: true
});

// plugins
await app.register(jwtPlugin);

// routes
await app.register(authRoutes, {prefix: '/auth'});
await app.register(userRoutes, {prefix: '/users'});

// Example extra route
app.get('/hello/:name', {
    schema: {
        tags: ['Test'],
        params: {
            type: 'object',
            properties: {
                name: {type: 'string'}
            }
        },
        response: {
            200: {
                type: 'object',
                properties: {
                    message: {type: 'string'}
                }
            }
        }
    }
}, async (request) => {
    const {name} = request.params;
    return {message: `Hello, ${name}!`};
});

try {
    await app.listen({port: 3000, host: '0.0.0.0'});
} catch (err) {
    app.log.error(err);
    process.exit(1);
}
