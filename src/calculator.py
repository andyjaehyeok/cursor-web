def add(a, b):
    """
    두 숫자를 더하는 함수
    
    Args:
        a: 첫 번째 숫자
        b: 두 번째 숫자
    
    Returns:
        두 숫자의 합
    """
    return a + b


if __name__ == "__main__":
    # 테스트
    result = add(5, 3)
    print(f"5 + 3 = {result}")
    
    result = add(10, 20)
    print(f"10 + 20 = {result}")
