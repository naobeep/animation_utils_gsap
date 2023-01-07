const getCollapseDelay = chars => {
  const subtractedTime = amountTime - effectDuration;
  let collapseDelayTimes = Array.from(chars).map(() => {
    const actualDuration = Math.random() * Math.random() * amountTime;
    return actualDuration > subtractedTime
      ? subtractedTime
      : subtractedTime - actualDuration;
  });
  collapseDelayTimes = collapseDelayTimes.sort(() => Math.random() - 0.5);
  return collapseDelayTimes;
};
const setCollapseDelay = (collapseDelayTimes, chars) => {
  chars.forEach((char, i) => {
    char.setAttribute(
      'style',
      `transition-delay: ${collapseDelayTimes[i]}s; transition-property: all;`
    );
  });
};

// case 'collapse':
//   delete staggerProps.each;
const collapseDelayTimes = getCollapseDelay(chars);
setCollapseDelay(collapseDelayTimes, chars);
// break;
