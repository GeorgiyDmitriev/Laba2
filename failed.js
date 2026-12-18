function filterFailed(data, passScore) {
    const names = [];

    for (let i = 0; i < data.length; i++) {
        if (data[i].score < passScore) {
            names.push(data[i].name);
        }
    }

    return names;
}

export { filterFailed };
