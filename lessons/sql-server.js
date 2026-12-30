LESSONS["sql-server"] = [
    ["Dùng SQL Server", "Using SQL Server", [
      ["T-SQL cơ bản", "T-SQL basics",
        "Dùng `NVARCHAR` và tiền tố `N` cho chữ Unicode. `OUTPUT` trả về dòng vừa ghi. Phân trang bằng `OFFSET ... FETCH`.",
        "Use `NVARCHAR` and the `N` prefix for Unicode text. `OUTPUT` returns written rows. Page with `OFFSET ... FETCH`.",
        [[`CREATE TABLE dbo.Products (
  Id    INT IDENTITY PRIMARY KEY,
  Name  NVARCHAR(200) NOT NULL,
  Price DECIMAL(12, 2) NOT NULL
);
INSERT dbo.Products (Name, Price) OUTPUT inserted.Id VALUES (N'Café table', 120);

SELECT Id, Name FROM dbo.Products ORDER BY Id OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY;`, ""]]],
      ["Procedure và lỗi", "Procedures and errors",
        "`SET XACT_ABORT ON` tự rollback khi có lỗi. `THROW` ném lại lỗi gốc cho app.",
        "`SET XACT_ABORT ON` rolls back on errors. `THROW` re-raises the original error to the app.",
        [[`CREATE OR ALTER PROCEDURE dbo.Transfer @From INT, @To INT, @Amount DECIMAL(12, 2) AS
BEGIN
  SET NOCOUNT, XACT_ABORT ON;
  BEGIN TRY
    BEGIN TRAN;
    UPDATE dbo.Accounts SET Balance -= @Amount WHERE Id = @From AND Balance >= @Amount;
    IF @@ROWCOUNT = 0 THROW 50001, 'Insufficient funds', 1;
    UPDATE dbo.Accounts SET Balance += @Amount WHERE Id = @To;
    COMMIT;
  END TRY
  BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK;
    THROW;
  END CATCH
END`, ""]]],
      ["Index và execution plan", "Indexes and execution plans",
        "Cột trong `INCLUDE` giúp truy vấn đọc xong ngay trên index. Query Store giữ lịch sử plan để so khi truy vấn bỗng chậm đi.",
        "`INCLUDE` columns let a query finish on the index alone. Query Store keeps plan history to compare when a query suddenly slows down.",
        [[`CREATE INDEX IX_Orders_Customer ON dbo.Orders (CustomerId, CreatedAt DESC) INCLUDE (Total);
SET STATISTICS IO, TIME ON;
ALTER DATABASE Shop SET QUERY_STORE = ON;`, ""]]]
    ]]
];
