function minSubarraySum(arr) {
    let n = arr.length;
    let minSum = arr;

    for (let i = 0; i < n; i++) {
        let currentSum = 0;
        for (let j = i; j < n; j++) {
            currentSum += arr[j];
            if (currentSum < minSum) {
                minSum = currentSum;
            }
        }
    }

    return minSum;
}
