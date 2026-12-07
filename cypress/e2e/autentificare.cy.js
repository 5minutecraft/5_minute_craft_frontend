// Test automat end-to-end pentru modulul „Autentificare” (Testiny TCF-6: TC-17 ... TC-20).
// Fiecare test pornește din browser și trece prin frontend, backend și baza de date.

// Contul de admin creat de backend la pornire (ADMIN_EMAIL / ADMIN_PASSWORD din .env.example).
const ADMIN_EMAIL = 'admin@admin.ro';
const ADMIN_PASSWORD = 'admin123';

describe('Autentificare', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit('/login');
  });

  it('TC-17: înregistrează un cont nou și intră în aplicație', () => {
    const email = `cypress.${Date.now()}@stud.usv.ro`;

    cy.contains('button', 'Înregistrare').click();
    cy.get('input[name="lastName"]').type('Popescu');
    cy.get('input[name="firstName"]').type('Mihai');
    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type('Parola123');
    cy.get('input[name="termsAccepted"]').check();
    cy.get('button[type="submit"]').click();

    // Local, fără setări de email, contul e activat direct și utilizatorul ajunge în panou.
    cy.location('pathname', { timeout: 10000 }).should('eq', '/dashboard');
    cy.contains('h1', 'Salut, Mihai!').should('be.visible');
  });

  it('TC-18: autentificare reușită cu un cont activ, apoi ieșire din cont', () => {
    cy.get('input[name="email"]').type(ADMIN_EMAIL);
    cy.get('input[name="password"]').type(ADMIN_PASSWORD, { log: false });
    cy.get('button[type="submit"]').click();

    cy.location('pathname', { timeout: 10000 }).should('eq', '/dashboard');
    cy.contains('h1', 'Salut,').should('be.visible');
    cy.window().its('localStorage.token').should('be.a', 'string');

    cy.contains('button', 'Ieși din cont').click();
    cy.location('pathname').should('eq', '/login');
    cy.window().its('localStorage.token').should('not.exist');
  });

  it('TC-19: autentificare eșuată la introducerea unei parole greșite', () => {
    cy.get('input[name="email"]').type(ADMIN_EMAIL);
    cy.get('input[name="password"]').type('ParolaGresita1');
    cy.get('button[type="submit"]').click();

    cy.get('[role="alert"]').should('contain', 'incorecte');
    cy.location('pathname').should('eq', '/login');
  });

  it('TC-20: butonul „ochi” arată și ascunde parola', () => {
    cy.get('input[name="password"]').type('Parola123').should('have.attr', 'type', 'password');

    cy.get('button[aria-label="Arată parola"]').click();
    cy.get('input[name="password"]').should('have.attr', 'type', 'text');

    cy.get('button[aria-label="Ascunde parola"]').click();
    cy.get('input[name="password"]').should('have.attr', 'type', 'password');
  });
});
