module.exports = async (jobRequest, context) => {
  try {
    const catalyst = require("zcatalyst-sdk-node").initialize(context);

    const datastore = catalyst.datastore();
    const statsTable = datastore.table("UserStats");

    await statsTable.insertRow({
      total_users: 1,
      run_time: new Date(),
      note: "Job triggered after user creation"
    });

    console.log("Background job executed");

  } catch (err) {
    console.error("Job error:", err);
  }
};
