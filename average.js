function calculateAverage(data) {
    let sum = 0;

    for (let i = 0; i < data.length; i++) {
        sum += data[i].score;
    }

    return sum / data.length;
}

export { calculateAverage };
