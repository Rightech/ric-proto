// The standalone echo server logs through the default registry's console.
const { registry } = require(".");

registry
  .addServer("ric-echo", {
    async SayHello({ name }) {
      const message = `hello ${name || "stranger"}`;
      return { message };
    },
  })
  .withLogEnabled();
