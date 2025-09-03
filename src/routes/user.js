export default async function userRoutes(app) {
    app.get('/me', { preHandler: [app.authenticate] }, async (request) => {
        return { user: request.user };
    });
}
