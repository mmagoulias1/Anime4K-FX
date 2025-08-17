export const safeRegex = function(pattern, str, timeout=100) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      resolve({match: false, error: 'Regex timeout'});
    }, timeout);

    try {
      const regex = new RegExp(pattern);
      const result = regex.test(str);
      clearTimeout(timer);
      resolve({match: result, error: null});
    } catch(e) {
      clearTimeout(timer);
      resolve({match: false, error: e.message});
    }
  });
}; 