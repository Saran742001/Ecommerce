const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: "sandbox",
  client_id: "AVpHAe974arr0cwbQi2GJyAaWucftRBxL4W_mORJ10H8mbeAcgQnXbCKvCl2a7vlnue0ysiuEX1qbotq",
  client_secret: "EM-eiZy9eK2wEjr7J9s9j9LZzBVSjgPe36I7mKlfbFv60HuevDHz-l9b4n3GM6Me92y3y1HwZPNBWlh2",
});

module.exports = paypal;