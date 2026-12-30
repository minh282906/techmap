LESSONS["cypress"] = [
    ["Dùng Cypress", "Using Cypress", [
      ["Lệnh và tự thử lại", "Commands and retrying",
        "Lệnh `cy` xếp vào hàng đợi, không trả về Promise nên không dùng `await`. Truy vấn và `should` tự thử lại tới khi đạt.",
        "`cy` commands are queued and don't return Promises, so don't `await` them. Queries and `should` retry until they pass.",
        [[`describe("todos", () => {
  beforeEach(() => cy.visit("/"));

  it("adds a todo", () => {
    cy.get("[data-cy=new]").type("Buy milk{enter}");
    cy.get("[data-cy=item]").should("have.length", 1).first().should("contain", "Buy milk");
  });
});`, ""]]],
      ["Chặn request", "Intercepting requests",
        "`cy.intercept` giả phản hồi hoặc chờ request thật bằng alias, tránh `cy.wait` với số mili giây.",
        "`cy.intercept` stubs responses or waits for real requests by alias, instead of `cy.wait` with milliseconds.",
        [[`cy.intercept("GET", "/api/users", { fixture: "users.json" }).as("users");
cy.visit("/users");
cy.wait("@users");
cy.contains("An").should("be.visible");`, ""]]],
      ["Đăng nhập và CI", "Login and CI",
        "`cy.session` nhớ phiên đăng nhập giữa các test. Đăng nhập bằng API thay vì qua giao diện mỗi lần.",
        "`cy.session` caches a login between tests. Sign in through the API rather than the UI each time.",
        [[`Cypress.Commands.add("login", (email) => {
  cy.session(email, () => {
    cy.request("POST", "/api/login", { email, password: "test-password" });
  });
});`, ""],
        [`npx cypress open
npx cypress run --browser chrome --spec "cypress/e2e/login.cy.js"`, "", "sh"]]]
    ]]
];
