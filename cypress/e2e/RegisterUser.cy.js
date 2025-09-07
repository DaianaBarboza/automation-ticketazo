/// <reference types="cypress" />

describe("HAppyPath-RegisterUser", () => {
  it("RegisterUser ", () => {
    cy.visit("https://ticketazo.com.ar/auth/registerUser");
    cy.getDataCy("input-nombres").type("Ana catalina");
    cy.getDataCy("input-apellido").type("Gimenez");
    cy.fillData("input-telefono", "1189655421");
    cy.fillData("input-dni", "38534212");
    cy.fillData("select-provincia", "Buenos Aires{Enter}");
    cy.fillData("select-localidad", "9 de julio{Enter}");
    cy.fillData("input-email", "ana.catalina94@yahoo.com.ar");
    cy.fillData("input-confirmar-email", "ana.catalina94@yahoo.com.ar");
    cy.fillData("input-password", "Qwer$4");
    cy.fillData("input-repetir-password", "Qwer$4");
    // selecciona el icono del calendario
    cy.get('[data-slot="selector-button"]').click()
    // selecciona el header y clieckea. Después selecciona solo el picker-item con value x.
    cy.get('[data-slot="header"]').click().get('[data-slot="picker-item"][data-value="6"]').click()
    
    cy.get('[data-cy="btn-registrarse"]').click();
  });

  it("RegisterUser", () => {
    cy.visit("https://ticketazo.com.ar/auth/registerUser");
    cy.get('[data-cy="input-nombres"]').type("Bruno Ariel");
    cy.get('[data-cy="input-apellido"]').type("Gonzalez");
    cy.get('[data-cy="input-telefono"]').type("3514448912");
    cy.get('[data-cy="input-dni"]').type("30224583");
    cy.get('[data-cy="select-provincia"]').type("Córdoba{Enter}");
    cy.get('[data-cy="select-localidad"]').type("Aldea Santa María{Enter}");
    cy.get('[data-cy="input-email"]').type("brunocb.95@gmail.com");
    cy.get('[data-cy="input-confirmar-email"]').type("bruno@gmail.com");
    cy.get('[data-cy="input-password"]').type("%$234yz9");
    cy.get('[data-cy="input-repetir-password"]').type("%$234yz9");
    cy.get('[data-cy="btn-registrarse"]').click();
  });

  it("RegisterUser", () => {
    cy.visit("https://ticketazo.com.ar/auth/registerUser");
    cy.get('[data-cy="input-nombres"]').type("Ariadna Dalma");
    cy.get('[data-cy="input-apellido"]').type("Gonzalez");
    cy.get('[data-cy="input-telefono"]').type("1188537120");
    cy.get('[data-cy="input-dni"]').type("40223893");
    cy.get('[data-cy="select-provincia"]').type("Buenos Aires{Enter}");
    cy.get('[data-cy="select-localidad"]').type("La Plata{Enter}");
    cy.get('[data-cy="input-email"]').type("Ari.15@yahoo.com.ar");
    cy.get('[data-cy="input-confirmar-email"]').type("Ari.15@yahoo.com.ar");
    cy.get('[data-cy="btn-registrarse"]').click();
  });

  it("RegisterUser", () => {
    cy.visit("https://ticketazo.com.ar/auth/registerUser");
    cy.get('[data-cy="input-nombres"]').type("Pedro Esteban");
    cy.get('[data-cy="input-apellido"]').type("Gutierrez");
    cy.get('[data-cy="input-telefono"]').type("3882657741");
    cy.get('[data-cy="input-dni"]').type("37154998");
    cy.get('[data-cy="select-provincia"]').type("jujuy{Enter}");
    cy.get('[data-cy="select-localidad"]').type("humahuaca{Enter}");
    cy.get('[data-cy="input-email"]').type("Pedrito_G25@hotmail.com");
    cy.get('[data-cy="input-confirmar-email"]').type("Pedrito_G25@hotmail.com");
    cy.get('[data-cy="input-password"]').type("$dwzÑlkv334");
    cy.get('[data-cy="btn-registrarse"]').click();
  });
  it("RegisterUser", () => {
    cy.visit("https://ticketazo.com.ar/auth/registerUser");
    cy.get('[data-cy="input-nombres"]').type("Karina");
    cy.get('[data-cy="input-apellido"]').type("Benitez");
    cy.get('[data-cy="input-telefono"]').type("3884269756");
    cy.get('[data-cy="input-dni"]').type("18635249");
    cy.get('[data-cy="select-provincia"]').type("jujuy{Enter}");
    cy.get('[data-cy="select-localidad"]').type("humahuaca{Enter}");
    cy.get('[data-cy="input-email"]').type("karina.b15@outlook.com");
    cy.get('[data-cy="input-confirmar-email"]').type("karina-b15@outlook.com");
    cy.get('[data-cy="input-password"]').type("kaariib$15");
    cy.get('[data-cy="input-repetir-password"]').type("kaariib$15");
    cy.get('[data-cy="btn-registrarse"]').click();
  });
  it("RegisterUser", () => {
    cy.visit("https://ticketazo.com.ar/auth/registerUser");
    cy.get('[data-cy="input-nombres"]').type("Luca$5");
    cy.get('[data-cy="input-apellido"]').type("lopez");
    cy.get('[data-cy="input-telefono"]').type("1542369875");
    cy.get('[data-cy="input-dni"]').type("39654239");
    cy.get('[data-cy="select-provincia"]').type(
      "Ciudad Autonoma de Buenos Aires{Enter}"
    );
    cy.get('[data-cy="select-localidad"]').type("Almagro{Enter}");
    cy.get('[data-cy="input-email"]').type("Luquitas_acade@live.com.ar");
    cy.get('[data-cy="input-confirmar-email"]').type(
      "Luquitas_acade@live.com.ar"
    );
    cy.get('[data-cy="input-password"]').type("45*Hj&%LKJ");
    cy.get('[data-cy="input-repetir-password"]').type("45*Hj&%LKJ");
    cy.get('[data-cy="btn-registrarse"]').click();
  });
});
