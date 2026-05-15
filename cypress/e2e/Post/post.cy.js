describe('Teste de post', () => {
    let dadosPost;

    beforeEach(() => {
        cy.fixture('post').then((post) => {
            dadosPost = post;
        });
    });

    it('validando se há um post criado', () => {
        cy.request('POST', 'https://jsonplaceholder.typicode.com/posts')
            .then((response) => {
                expect(response.status).to.eq(201);
                expect(response.body).to.not.be.null;
            });
    });

    it('Realizando um post com dados da fixture', () => {
        cy.request({
            method: 'POST',
            url: 'https://jsonplaceholder.typicode.com/posts',
            body: {
                userId: dadosPost.userId,
                title: dadosPost.title,
                body: dadosPost.body
            }
        }).then((response) => {
            expect(response.status).to.eq(201);
            expect(response.body).to.have.property('id', 101);
            // Validando que o título que voltou é o mesmo da fixture
            expect(response.body.title).to.eq(dadosPost.title);
        });
    });
});