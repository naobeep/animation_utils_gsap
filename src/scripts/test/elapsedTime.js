export const elapsedTime = async func => {
  console.log('Start!');
  const startTime = new Date();

  await func();

  console.log('Complete!');
  const elapsedTime = new Date() - startTime;
  console.log(`Execution time: ${elapsedTime}ms`);
};
