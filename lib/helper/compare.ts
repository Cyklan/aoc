export const lessThanByKey = <K extends PropertyKey>(k: K, compareTo: number) => {
    return (value: Record<K, number>) => value[k] < compareTo
}

export const moreThanByKey = <K extends PropertyKey>(k: K, compareTo: number) => {
    return (value: Record<K, number>) => value[k] > compareTo
}