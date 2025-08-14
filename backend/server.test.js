const request = require("supertest");
const express = require("express");
const bodyParser = require("body-parser");
const app = express();

// Import your server routes
app.use(bodyParser.json());
const routes = require("./server"); // adjust path if needed
app.use(routes);

describe("Backend API Tests", () => {
  test("POST /validate fails with invalid Aadhaar", async () => {
    const response = await request(app)
      .post("/validate")
      .send({ aadhaar_number: "1234", entrepreneur_name: "Test", declaration_consent: true });
    expect(response.status).toBe(400);
    expect(response.body.errors.aadhaar_number).toBe("Invalid Aadhaar number");
  });

  test("POST /validate passes with valid data", async () => {
    const response = await request(app)
      .post("/validate")
      .send({ aadhaar_number: "123456789012", entrepreneur_name: "Test", declaration_consent: true });
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });

  test("POST /submit inserts data successfully", async () => {
    const response = await request(app)
      .post("/submit")
      .send({
        aadhaar_number: "123456789012",
        entrepreneur_name: "Test",
        pan_number: "ABCDE1234F",
        organisation_type: "1. Proprietary / एकल स्वामित्व",
      });
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});
