export const sortAscByKey = <T extends object>(key: keyof T) => {
    return (a: T, b: T) => a[key] < b[key] ? 1 : -1;
}

export const sortDescByKey = <T extends object>(key: keyof T) => {
    return (a: T, b: T) => a[key] > b[key] ? 1 : -1;
}