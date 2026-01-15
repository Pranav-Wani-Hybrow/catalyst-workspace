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

    // ✅ 1. Save user
    await table.insertRow({
      name: name,
      location: location
    });

    // ✅ 2. ADD JOB SCHEDULING HERE
    const jobpool = catalyst.jobpool();

    await jobpool.submitJob("user_background_job", {
      user_name: name,
      user_location: location
    });

    // ✅ 3. Response
    basicIO.write(
      JSON.stringify({
        status: "success",
        message: "User saved successfully and background job triggered",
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
