/**
 * @param {import('./types/basicio').Context} context
 * @param {import('./types/basicio').BasicIO} basicIO
 */
module.exports = async (context, basicIO) => {
  try {
    const catalystSDK = require("zcatalyst-sdk-node");
    const catalyst = catalystSDK.initialize(context);

    const datastore = catalyst.datastore();
    const table = datastore.table("Users");

    const name = basicIO.getArgument("name");
    const location = basicIO.getArgument("location");

    if (!name || !location) {
      basicIO.write(
        JSON.stringify({
          status: "error",
          message: "Name and location are required"
        })
      );
      context.close();
      return;
    }

    await table.insertRow({
      name: name,
      location: location
    });

    basicIO.write(
      JSON.stringify({
        status: "success",
        message: "User saved successfully",
        data: {
          name,
          location
        }
      })
    );

  } catch (err) {
    basicIO.write(
      JSON.stringify({
        status: "error",
        message: err.message
      })
    );
  }

  context.close();
};
