function findClosestTemperatures(temps, target) {
    let left = 0;
    let right = temps.length - 1;
    let minDiff = Infinity;
    let closestPair = [temps[left], temps[right]];

    while (left < right) {
        let currentSum = temps[left] + temps[right];
        let currentDiff = Math.abs(target - currentSum);

        if (currentDiff < minDiff) {
            minDiff = currentDiff;
            closestPair = [temps[left], temps[right]];
        }

        if (currentSum < target) {
            left++;
        } else if (currentSum > target) {
            right--;
        } else {
            return closestPair;
        }
    }

    return closestPair;
}
