function findTopStudent(data) {
    let best = data[0];

    for (let i = 1; i < data.length; i++) {
        if (data[i].score > best.score) {
            best = data[i];
        }
    }

    return best.name;
}

export { findTopStudent };
