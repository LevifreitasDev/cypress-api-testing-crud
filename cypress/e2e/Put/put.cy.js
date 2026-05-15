describe('Teste de PUT', () => {

    let dadosPost;

    beforeEach(() => {
        cy.fixture('put').then((put) => {
            dadosPost = put;
        });
    });

    it('Deve atualizar um post existente', () => {
        cy.request({
            method: 'PUT',
            url: 'https://jsonplaceholder.typicode.com/posts/1',
            body: dadosPost

        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.title).to.eq(dadosPost.title);
            expect(response.body.body).to.eq(dadosPost.body)
            expect(response.body.id).to.eq(1);
        });
    });

    it('Deve retornar erro ao atualizar um post inexistente', () => {
        cy.request({
            method: 'PUT',
            url: 'https://jsonplaceholder.typicode.com/posts/9999',
            failOnStatusCode: false,
            body: {
                title: "Casa"
            }
        }).then((response) => {
            expect(response.status).to.be.oneOf([404, 500]);
        });
    });
});