describe("To do List", function () {
  it("Adding Task", function () {
    cy.visit("http://localhost/simple-todo-list-php/");
    cy.get("#task").click().type("Shopping");
    cy.conatins("Add Task").click();
    cy.wait(1000);
    cy.get("#task").click().type("Walking");
    cy.conatins("Add Task").click();
    cy.wait(2000);
    cy.get("#task").click().type("Talking");
    cy.contains("Add Task").click();
  });
});
