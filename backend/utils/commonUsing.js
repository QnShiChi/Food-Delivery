const removeZero = item => (
    Object
        .keys(item)
        .filter(key => item[key] !== 0)
        .reduce((newObj, key) => {
            newObj[key] = item[key];
            return newObj;
        }, {})
);

export { removeZero }