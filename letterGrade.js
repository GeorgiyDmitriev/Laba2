function addLetterGrade(data) {
    for (let i = 0; i < data.length; i++) {
        const score = data[i].score;
        let letter = "C";

        if (score >= 90) {
            letter = "A";
        } else if (score >= 75) {
            letter = "B";
        }

        data[i].letter = letter;
    }

    return data;
}

export { addLetterGrade };
