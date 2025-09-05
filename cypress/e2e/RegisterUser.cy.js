/// <reference types="cypress" />

describe("HAppyPath-RegisterUser", () => {
  it("RegisterUser", () => {
    cy.visit("https://ticketazo.com.ar/auth/registerUser")
    cy.get('[data-cy="input-nombres"]').type("Ana catalina")
    cy.get('[data-cy="input-apellido"]').type("Gimenez")
    cy.get('[data-cy="input-telefono"]').type("1189655421")
    cy.get('[data-cy="input-dni"]').type("38534212")
    cy.get('[data-cy="select-provincia"]').type("Buenos Aires{Enter}")
    cy.get('[data-cy="select-localidad"]').type("9 de julio{Enter}")

    //1, cy get button del calendario
    //cy.get('[data-cy="input-fecha-nacimiento"]').type('24-03-1994{enter}')

    //2, seleccionar el día y seleccionar el numero

    //3, seleccionar el mes y seleccinar el nombre de mes

    //4, seleccionar el año y seleccionar el numero

    cy.get('[data-cy="input-email"]').type("ana.catalina94@yahoo.com.ar")
    cy.get('[data-cy="input-confirmar-email"]').type("ana.catalina94@yahoo.com.ar")
    cy.get('[data-cy="input-password"]').type("Qwer$4")
    cy.get('[data-cy="input-repetir-password"]').type("Qwer$4")
    cy.get('[data-cy="btn-registrarse"]').click()

    describe("HAppyPath-RegisterUser", () => {
      it("RegisterUser", () => {
        cy.visit("https://ticketazo.com.ar/auth/registerUser")
        cy.get('[data-cy="input-nombres"]').type("Bruno Ariel")
        cy.get('[data-cy="input-apellido"]').type("Gonzalez")
        cy.get('[data-cy="input-telefono"]').type("3514448912")
        cy.get('[data-cy="input-dni"]').type("30224583")
        cy.get('[data-cy="select-provincia"]').type("Córdoba{Enter}")
        cy.get('[data-cy="select-localidad"]').type("Aldea Santa María{Enter}")
        cy.get('[data-cy="input-email"]').type("brunocb.95@gmail.com")
        cy.get('[data-cy="input-confirmar-email"]').type("brunocb.95@gmail.com")
        cy.get('[data-cy="input-password"]').type("%$234yz9")
        cy.get('[data-cy="input-repetir-password"]').type("%$234yz9")
        cy.get('[data-cy="btn-registrarse"]').click()

        describe("HAppyPath-RegisterUser", () => {
      it("RegisterUser", () => {
        cy.visit("https://ticketazo.com.ar/auth/registerUser")
        cy.get('[data-cy="input-nombres"]').type("Ariadna Dalma")
        cy.get('[data-cy="input-apellido"]').type("Gonzalez")
        cy.get('[data-cy="input-telefono"]').type("1188537120")
        cy.get('[data-cy="input-dni"]').type("40223893")
        cy.get('[data-cy="select-provincia"]').type("Buenos Aires{Enter}")
        cy.get('[data-cy="select-localidad"]').type("La Plata{Enter}")
        cy.get('[data-cy="input-email"]').type("Ari.15@yahoo.com.ar")
        cy.get('[data-cy="input-confirmar-email"]').type("Ari.15@yahoo.com.ar")
        cy.get('[data-cy="input-password"]').type("@15i$cxv")
        cy.get('[data-cy="input-repetir-password"]').type("@15i$cxv")
         cy.get('[data-cy="btn-registrarse"]').click()

        describe("HAppyPath-RegisterUser", () => {
         it("RegisterUser", () => {
        cy.visit("https://ticketazo.com.ar/auth/registerUser")
        cy.get('[data-cy="input-nombres"]').type("Pedro Esteban")
        cy.get('[data-cy="input-apellido"]').type("Gutierrez")
        cy.get('[data-cy="input-telefono"]').type("3882657741")
        cy.get('[data-cy="input-dni"]').type("37154998")
        cy.get('[data-cy="select-provincia"]').type("Jujuy{Enter}")
        cy.get('[data-cy="select-localidad"]').type("Humahuaca{Enter}")
        cy.get('[data-cy="input-email"]').type("Pedrito_G25@hotmail.com")
        cy.get('[data-cy="input-confirmar-email"]').type("Pedrito_G25@hotmail.com")
        cy.get('[data-cy="input-password"]').type("$dwzÑlkv334")
        cy.get('[data-cy="input-repetir-password"]').type("$dwzÑlkv334")
        cy.get('[data-cy="btn-registrarse"]').click()


      })
    })
  })
})
  })
})
})
})
