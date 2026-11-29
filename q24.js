function shortestSubarray(arr, target) {
    let n = arr.length;
    let minLen = Infinity;

    for (let i = 0; i < n; i++) {
        let sum = 0;
        for (let j = i; j < n; j++) {
            sum += arr[j];
            if (sum >= target) {
                let len = j - i + 1;
                if (len < minLen) {
                    minLen = len;
                }
                break;
            }
        }
    }

    if (minLen === Infinity) {
        return 0;
    }
    return minLen;
}
