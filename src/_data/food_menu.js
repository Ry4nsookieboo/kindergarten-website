const week1 = require('./week1.json');
const week2 = require('./week2.json');

// Flatten the weekly menu items into a single list
module.exports = function() {
  const list = [];
  
  // Add all items from week_1
  if (Array.isArray(week1)) {
    week1.forEach(item => {
      list.push({
        ...item,
        week: 'Week 1'
      });
    });
  }
  
  // Add all items from week_2
  if (Array.isArray(week2)) {
    week2.forEach(item => {
      list.push({
        ...item,
        week: 'Week 2'
      });
    });
  }
  
  return {
    list: list
  };
};