module.exports = async (jobRequest, context) => {
  try {
    const catalyst = require("zcatalyst-sdk-node").initialize(context);

    const datastore = catalyst.datastore();
    const table = datastore.table("UserStats");

    await table.insertRow({
      total_users: jobRequest.getJobParam("total_users"),
      run_time: new Date()
    });

    console.log("Job executed successfully");

  } catch (err) {
    console.error("Job error:", err);
  }
};
