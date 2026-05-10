if (typeof Object.groupBy !== 'function') {
  Object.groupBy = function groupBy(items, callback) {
    return items.reduce((acc, item, index) => {
      const key = callback(item, index)
      if (!Object.prototype.hasOwnProperty.call(acc, key)) {
        acc[key] = []
      }
      acc[key].push(item)
      return acc
    }, {})
  }
}
