가계부

Use Case
1. 현재 자산을 입력할 수 있다.
2. 가계부 내역을 입력할 수 있다.
3. 가계부 목록을 볼 수 있다.

Detail
> 가계부 내역 데이터
{
    "currentAsset": 1000000
}

// 가계부 내역
{
    "id" : "...",
    "category" : "coffee" | "meal" | "shopping" | "mart",
    "description" : "내용~~",
    "amount" : 1000,
    "createAt" : "2026-03-07T14:00:00.258Z",
    "fundsAtTheTime" : 100000, // 시점 잔액
}[]