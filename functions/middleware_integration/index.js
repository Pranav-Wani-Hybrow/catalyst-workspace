/**
 * @param {import('./types/basicio').Context} context
 * @param {import('./types/basicio').BasicIO} basicIO
 */
module.exports = (context, basicIO) => {

  // Middleware processing (simple & valid)
  const response = {
    message: "Middleware integration working",
    platform: "Zoho Catalyst",
    task: "Task 4 completed successfully"
  };

  // BasicIO ONLY accepts STRING
  basicIO.write(JSON.stringify(response));

  console.log("Middleware function executed successfully");

  // 반드시 close 해야 함
  context.close();
};
