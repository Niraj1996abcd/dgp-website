var http = require("http"),
  fs = require("fs"),
  ccav = require("./ccutils.js"),
  crypto = require("crypto"),
  qs = require("querystring");
const CartModel = require("../Models/CartModel.js");
const OrdersModel = require("../Models/Orders.Model.js");

exports.postRes = async function (request, response) {
  var ccavEncResponse = "",
    ccavResponse = "",
    workingKey = process.env.Working_Key, //Put in the 32-Bit key shared by CCAvenues.
    ccavPOST = "";

  //Generate Md5 hash for the key and then convert in base64 string
  var md5 = crypto.createHash("md5").update(workingKey).digest();
  var keyBase64 = Buffer.from(md5).toString("base64");

  //Initializing Vector and then convert in base64 string
  var ivBase64 = Buffer.from([
    0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b,
    0x0c, 0x0d, 0x0e, 0x0f,
  ]).toString("base64");

  ccavEncResponse += qs.stringify({ ...request.body });
  ccavPOST = qs.parse(ccavEncResponse);
  var encryption = ccavPOST.encResp;
  ccavResponse = ccav.decrypt(encryption, keyBase64, ivBase64);
  // The input string containing the URL query parameters
  // Function to parse the query string into an object
  function parseQueryString(ccavResponse) {
    const params = {};
    ccavResponse.split("&").forEach((param) => {
      const [key, value] = param.split("=");
      params[key] = decodeURIComponent(value || "");
    });
    return params;
  }

  // Parse the query string
  const queryParams = parseQueryString(ccavResponse);

  // Get the all value of the 'order_status' parameter and any neccessary value you want;
  const order_status = queryParams["order_status"];
  const customer_identifier = queryParams["merchant_param1"];

  const bookeddates = queryParams["trans_date"];



  if (
    order_status == "Invalid" ||
    order_status == "Aborted" ||
    order_status == "Cancelled" ||
    order_status == "Unsuccessful" ||
    order_status == "Failure"
  ) {
    var pData = "";
    pData = "<table border='1' cellspacing='2' cellpadding='2'><tr><td>";
    pData = pData + ccavResponse.replace(/=/gi, "</td><td>");
    pData = pData.replace(/&/gi, "</td></tr><tr><td>");
    pData =
      pData +
      "</td></tr></table>" +
      `<button class="return-button">
			<a href="https://valentinesaga.com">
			Return To Merchant Site
			</a>
		  </button>`;

    var statusText = "Payment Error";
    var statusColor = "#ff0000";

    htmlcode =
      '<html><head><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"><title>Error Response</title>' +
      '<style>' +
      'body { font-family: Arial, sans-serif; background-color: #f7f7f7; margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; height: 100vh; }' +
      '.container { max-width: 600px; padding: 20px; background-color: #fff; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1); border-radius: 5px; }' +
      'h1 { color: ' + statusColor + '; font-size: 24px; text-align: center; }' +
      'table { width: 100%; border-collapse: collapse; margin: 20px 0; }' +
      'table, td { border: 1px solid #ddd; }' +
      'td { padding: 10px; text-align: center; }' +
      '.return-button { background-color: #3498db; color: #fff; padding: 10px 20px; border: none; cursor: pointer; border-radius: 5px; text-align: center; }' +
      '.return-button a { text-decoration: none; color: #fff; }' +
      '</style>' +
      '<script>' +
      'setTimeout(function() {' +
      '   window.location.href = "https://valentinesaga.com";' +
      '}, 10000); // Redirect after 10 seconds' +
      '</script>' +
      '</head><body>' +
      '<div class="container">' +
      '<h1>' + statusText + '</h1>' +
      pData +
      '<button class="return-button">' +
      '<a href="https://valentinesaga.com">Return To Merchant Site</a>' +
      '</button>' +
      '</div>' +
      '</body></html>';

    response.writeHeader(200, { "Content-Type": "text/html" });
    response.write(htmlcode);





    // if (
    //   order_status == "Invalid" ||
    //   order_status == "Aborted" ||
    //   order_status == "Cancelled" ||
    //   order_status == "Unsuccessful" ||
    //   order_status == "Failure"
    // ) {
    //   var pData = "";
    //   pData = "<table border=1 cellspacing=2 cellpadding=2><tr><td>";
    //   pData = pData + ccavResponse.replace(/=/gi, "</td><td>");
    //   pData = pData.replace(/&/gi, "</td></tr><tr><td>");
    //   pData =
    //     pData +
    //     "</td></tr></table>" +
    //     `<button>
    // 		<a href="https://valentinesaga.com">
    // 		Return To Mernchant Site
    // 		</a>
    // 	  </button>`;
    //   htmlcode =
    //     '<html><head><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"><title>Response Handler</title></head><body><center><font size="4" color="blue"><b>Response Page</b></font><br>' +
    //     pData +
    //     "</center><br></body></html>";

    //   response.writeHeader(200, { "Content-Type": "text/html" });
    //   response.write(htmlcode);




    // try {
    //   let allorders = await CartModel.find({ userID: customer_identifier });
    //   console.log(allorders, "allorders");
    //   // adding products to orders
    //   let hala=await OrdersModel.insertMany(allorders);
    // 	console.log(hala,"hello")
    // //   await CartModel.deleteMany({ userID: customer_identifier });
    // } catch (error) {
    //   return response.end("error");
    // }
    // const cartOrders = await CartModel.find({ userID: customer_identifier });
    // const ordersToInsert = cartOrders.map((order) => ({
    //   // Map the fields from CartModel to OrdersModel as needed
    //   userID: order.userID,
    //   productID: order.productID,
    //   name: order.name,
    //   category: order.category,
    //   image: order.image,
    //   price: order.price,
    //   city: order.city,
    //   prod_details: order.prod_details,
    //   description: order.description,
    //   delivery_info: order.delivery_info,
    //   quantity: order.quantity,
    //   status: "pending",
    //   orderDate: order.orderDate,
    //   productMessage: order.productMessage,
    //   reviews: order.reviews,
    //   booked_dates: order.booked_dates,
    // }));

    // try {
    //   // 3. Use insertMany to insert multiple orders at once into OrdersModel
    //   const insertedOrders = await OrdersModel.insertMany(ordersToInsert);
    //   console.log("Orders inserted successfully:", insertedOrders);

    //   await CartModel.deleteMany({ userID: customer_identifier });
    //   console.log("Products removed from CartModel.");
    //   // Optionally, you can remove the orders from the CartModel if needed
    //   // await CartModel.deleteMany({ _id: { $in: cartOrders.map(order => order._id) } });
    // } catch (error) {
    //   console.error("Error inserting orders:", error);
    // }
    response.end();
    return;
  } else {
    //     var pData = "";
    //     pData = "<table border=1 cellspacing=2 cellpadding=2><tr><td>";
    //     pData = pData + ccavResponse.replace(/=/gi, "</td><td>");
    //     pData = pData.replace(/&/gi, "</td></tr><tr><td>");
    //     pData =
    //       pData +
    //       "</td></tr></table>" +
    //       `<button>
    // <a href="https://valentinesaga.com/orders">
    // See Your Orders
    // </a>
    // </button>`;
    //     htmlcode =
    //       '<html><head><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"><title>Response Handler</title></head><body><center><font size="4" color="blue"><b>Response Page</b></font><br>' +
    //       pData +
    //       "</center><br></body></html>";
    //     response.writeHeader(200, { "Content-Type": "text/html" });
    //     response.write(htmlcode);
    var pData = "";
    pData = "<table border='1' cellspacing='2' cellpadding='2'><tr><th>Parameter</th><th>Value</th></tr>";
    pData = pData + ccavResponse.replace(/=/gi, "</td><td>").replace(/&/gi, "</td></tr><tr><td>").replace(/\|/g, "</td><td>");
    pData = pData + "</td></tr></table>" +
      `<div class="return-button">
        <a href="https://valentinesaga.com/orders">
            See Your Orders
        </a>
    </div>`;

    var statusColor = order_status === "Success" ? "#009900" : "#ff0000";
    var statusText = order_status === "Success" ? "Payment Successful" : "Payment Error";

    htmlcode =
      '<html><head><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"><title>' + statusText + '</title>' +
      '<style>' +
      'body { font-family: Arial, sans-serif; background-color: #f7f7f7; margin: 0; margin-top:5%;  padding: 0; display: flex; justify-content: center; align-items: center; height: 100vh; }' +
      '.container { max-width: 600px; padding: 20px; background-color: #fff; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1); border-radius: 5px; }' +
      'h1 { color: ' + statusColor + '; font-size: 24px; text-align: center; }' +
      'table { width: 100%; border-collapse: collapse; margin: 20px 0; }' +
      'table, td, th { border: 1px solid #ddd; padding: 10px; text-align: left; }' +
      '.return-button { background-color: #3498db; color: #fff; padding: 10px 20px; border: none; cursor: pointer; border-radius: 5px; text-align: center; }' +
      '.return-button a { text-decoration: none; color: #fff; }' +
      '</style>' +
      '<script>' +
      'setTimeout(function() {' +
      '   window.location.href = "https://valentinesaga.com";' +
      '}, 15000); // Redirect after 10 seconds' +
      '</script>' +
      '</head><body>' +
      '<div class="container">' +
      '<h1>' + statusText + '</h1>' +
      pData +
      '<div class="return-button">' +
      '<a href="https://valentinesaga.com/orders">See Your Orders</a>' +
      '</div>' +
      '</div>' +
      '</body></html>';

    response.writeHeader(200, { "Content-Type": "text/html" });
    response.write(htmlcode);


    const cartOrders = await CartModel.find({ userID: customer_identifier });
    const ordersToInsert = cartOrders.map((order) => ({
      // Map the fields from CartModel to OrdersModel as needed
      userID: order.userID,
      productID: order.productID,
      name: order.name,
      category: order.category,
      image: order.image,
      price: order.price,
      city: order.city,
      prod_details: order.prod_details,
      description: order.description,
      delivery_info: order.delivery_info,
      quantity: order.quantity,
      status: "pending",
      orderDate: order.orderDate,
      productMessage: order.productMessage,
      reviews: order.reviews,
      booked_dates: bookeddates
    }));

    const address = queryParams["delivery_address"];
    ordersToInsert["address"] = address;

    try {
      // 3. Use insertMany to insert multiple orders at once into OrdersModel
      const insertedOrders = await OrdersModel.insertMany(ordersToInsert);

      console.log("Orders inserted successfully:", insertedOrders);

      await CartModel.deleteMany({ userID: customer_identifier });
      console.log("Products removed from CartModel.");
    } catch (error) {
      console.error("Error inserting orders:", error);
    }
    response.end();
    return;
  }
};
