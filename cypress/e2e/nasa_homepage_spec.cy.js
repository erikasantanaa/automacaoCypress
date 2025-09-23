describe('Página inicial da NASA', () => {
  it('carrega corretamente e exibe título', () => {
    cy.visit('https://www.nasa.gov/');
    // Verifica se o título da página contém "NASA"
    cy.title().should('include', 'NASA');
  });

  it('tem link para “Missions” ou “Missões” no menu', () => {
    cy.visit('https://www.nasa.gov/');
    // Verifica se há um link de missão (dependendo do texto no menu)
    cy.get('nav').contains(/Mission|Missions/).should('be.visible');
  });
});