import fs from "node:fs";
import { add, getStatusMessage } from "./src/app.js";

fs.mkdirSync("dist", { recursive: true });

const result = add(10, 15);
const status = getStatusMessage();

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Web App Demo</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      max-width: 640px;
      margin: 60px auto;
      padding: 20px;
      background: #f5f7fa;
    }
    .box {
      background: #ffffff;
      border: 1px solid #e1e4e8;
      border-radius: 8px;
      padding: 24px;
    }
  </style>
</head>
<body>
  <div class="box">
    <h1>${status}</h1>
    <p>Sample calculation (10 + 15): <strong>${result}</strong></p>
  </div>
</body>
</html>`;

fs.writeFileSync("dist/index.html", html);
console.log("Build finished.");
