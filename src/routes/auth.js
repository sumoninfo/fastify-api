import { registerUser, loginUser } from '../services/userService.js';

export default async function authRoutes(app) {
    // Register
    app.post('/register', {
        schema: {
            tags: ['Auth'],
            body: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                    email: { type: 'string', format: 'email', example: 'user@example.com' },
                    password: { type: 'string', minLength: 6, example: '123456' }
                }
            },
            response: {
                200: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer' },
                        email: { type: 'string' }
                    }
                },
                400: {
                    type: 'object',
                    properties: {
                        error: { type: 'string' }
                    }
                }
            }
        }
    }, async (request, reply) => {
        const { email, password } = request.body;
        try {
            const user = await registerUser(email, password);
            return user;
        } catch (err) {
            reply.code(400).send({ error: err.message });
        }
    });

    // Login
    app.post('/login', {
        schema: {
            tags: ['Auth'],
            body: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                    email: { type: 'string', format: 'email', example: 'user@example.com' },
                    password: { type: 'string', example: '123456' }
                }
            },
            response: {
                200: {
                    type: 'object',
                    properties: {
                        token: { type: 'string' }
                    }
                },
                400: {
                    type: 'object',
                    properties: {
                        error: { type: 'string' }
                    }
                }
            }
        }
    }, async (request, reply) => {
        const { email, password } = request.body;
        try {
            const user = await loginUser(email, password);
            const token = app.jwt.sign(user);
            return { token };
        } catch (err) {
            reply.code(400).send({ error: err.message });
        }
    });
}
