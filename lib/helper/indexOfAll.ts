export const indexOfAll = <T>(arr: T[], find: T, startFrom?: number) => {
    const indices = [];
    let i = startFrom ?? -1;

    while ((i = arr.indexOf(find, i + 1)) !== -1) {
        indices.push(i);
    }

    return indices;
}