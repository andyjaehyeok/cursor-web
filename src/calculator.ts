/**
 * 두 숫자를 더하는 함수
 * 
 * @param a - 첫 번째 숫자
 * @param b - 두 번째 숫자
 * @returns 두 숫자의 합
 */
export function add(a: number, b: number): number {
    return a + b;
}

// 테스트
if (require.main === module) {
    const result1 = add(5, 3);
    console.log(`5 + 3 = ${result1}`);
    
    const result2 = add(10, 20);
    console.log(`10 + 20 = ${result2}`);
}
