import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Shop Management API",
      version: "1.0.0",
      description: "API documentation for Shop, Fruit, Vegetable services",
    },
    servers: [
      {
        url: "http://localhost:5003",
      },
    ],

    
    tags: [
      {
        name: "Shops",
        description: "Shop Management APIs",
      },
      {
        name: "Fruits",
        description: "Fruit Management APIs",
      },
      {
        name: "Vegetables",
        description: "Vegetable Management APIs",
      },
    ],
  },

 apis: ["./src/routes/*.ts", "./src/routes/**/*.ts"],

};

export const swaggerSpec = swaggerJsdoc(options);