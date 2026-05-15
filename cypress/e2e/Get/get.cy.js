describe('Teste de get', () => {
    it('Validando um post ou elemento', () => {
        cy.request('GET', 'https://jsonplaceholder.typicode.com/posts')
            .then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body).to.not.be.null;
            })
    })

    it('Validando se eu possui um comentário', () => {
        cy.request('GET', 'https://jsonplaceholder.typicode.com/posts/1')
            .then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body).to.have.property('id', 1)
                expect(response.body.title).to.be.a('string')
            })
    })
})

